//! Memory-Mapped / Sequential WAL Replay Engine with Hard Tail Truncation on Corruption.

use std::fs::{File, OpenOptions};
use std::io::{Read, Seek, SeekFrom};
use std::path::Path;
use log::{warn, info};
use aura_core::{AuraError, AuraResult, WAL_FILE_MAGIC};
use super::header::RawWALHeader;

pub fn recover_and_truncate_wal<P: AsRef<Path>>(path: P) -> AuraResult<(File, u64)> {
    let mut file = OpenOptions::new()
        .read(true)
        .write(true)
        .create(true)
        .open(path)
        .map_err(|_| AuraError::WALMagicMismatch)?;

    file.seek(SeekFrom::Start(0)).map_err(|_| AuraError::WALMagicMismatch)?;
    
    let mut cursor = 0u64;
    let mut last_valid_sequence = 0u64;

    loop {
        let mut header_buf = [0u8; 48];
        if file.read_exact(&mut header_buf).is_err() {
            break; // Clean EOF
        }

        let header: RawWALHeader = unsafe { std::ptr::read(header_buf.as_ptr() as *const RawWALHeader) };

        if header.file_magic != WAL_FILE_MAGIC {
            warn!("⚠️ WAL Magic mismatch at offset {}. Hard truncating tail.", cursor);
            file.set_len(cursor).map_err(|_| AuraError::WALFsyncFailed)?;
            break;
        }

        let payload_len = header.payload_len as usize;
        let mut payload_buf = vec![0u8; payload_len];

        if file.read_exact(&mut payload_buf).is_err() {
            warn!("⚠️ Truncated payload read at offset {}. Hard truncating tail.", cursor);
            file.set_len(cursor).map_err(|_| AuraError::WALFsyncFailed)?;
            break;
        }

        let computed_payload_crc = crc32fast::hash(&payload_buf);
        if computed_payload_crc != header.payload_crc || header.compute_header_crc() != header.header_crc {
            warn!("⚠️ CRC Checksum failure at offset {}. Hard truncating tail.", cursor);
            file.set_len(cursor).map_err(|_| AuraError::WALFsyncFailed)?;
            break;
        }

        last_valid_sequence = header.sequence_id;
        cursor += 48 + payload_len as u64;
    }

    file.seek(SeekFrom::End(0)).map_err(|_| AuraError::WALFsyncFailed)?;
    info!("✅ WAL Recovery completed successfully. Last valid sequence: {}", last_valid_sequence);
    
    Ok((file, last_valid_sequence))
}