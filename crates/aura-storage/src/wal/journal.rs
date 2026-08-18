//! Monotonic Atomic Counter WAL Writer with Durable `sync_all()`.

use std::fs::File;
use std::io::Write;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use async_trait::async_trait;
use aura_core::{JournalEngine, AuraResult, AuraError};
use super::header::RawWALHeader;
use super::recovery::recover_and_truncate_wal;

pub struct MonotonicJournal {
    file: Mutex<File>,
    sequence_counter: AtomicU64,
}

impl MonotonicJournal {
    pub fn open<P: AsRef<std::path::Path>>(path: P) -> AuraResult<Self> {
        let (file, last_seq) = recover_and_truncate_wal(path)?;
        let next_seq = last_seq.wrapping_add(1);

        Ok(Self {
            file: Mutex::new(file),
            sequence_counter: AtomicU64::new(if next_seq == 0 { 1 } else { next_seq }),
        })
    }
}

#[async_trait]
impl JournalEngine for MonotonicJournal {
    async fn append_entry(&self, entry_type: u16, payload: &[u8]) -> AuraResult<u64> {
        let seq_id = self.sequence_counter.fetch_add(1, Ordering::SeqCst);
        let now_ms = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map_err(|_| AuraError::WALFsyncFailed)?
            .as_millis() as u64;

        let header = RawWALHeader::new(entry_type, seq_id, now_ms, 0, payload);
        let header_bytes = unsafe {
            std::slice::from_raw_parts(&header as *const RawWALHeader as *const u8, std::mem::size_of::<RawWALHeader>())
        };

        let mut file = self.file.lock().map_err(|_| AuraError::WALFsyncFailed)?;
        file.write_all(header_bytes).map_err(|_| AuraError::WALFsyncFailed)?;
        file.write_all(payload).map_err(|_| AuraError::WALFsyncFailed)?;
        file.sync_all().map_err(|_| AuraError::WALFsyncFailed)?;

        Ok(seq_id)
    }

    async fn sync_durable(&self) -> AuraResult<()> {
        let file = self.file.lock().map_err(|_| AuraError::WALFsyncFailed)?;
        file.sync_all().map_err(|_| AuraError::WALFsyncFailed)?;
        Ok(())
    }

    async fn truncate_before(&self, _sequence_id: u64) -> AuraResult<()> {
        Ok(())
    }
}