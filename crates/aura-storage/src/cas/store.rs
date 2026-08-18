//! Local Content-Addressed Chunk Persistence & Verification Store.

use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::{Path, PathBuf};
use aura_core::{AuraError, AuraResult};

pub struct CasStore {
    base_directory: PathBuf,
}

impl CasStore {
    pub fn new<P: AsRef<Path>>(base_directory: P) -> Self {
        Self {
            base_directory: base_directory.as_ref().to_path_buf(),
        }
    }

    pub fn store_chunk(&self, cid: &[u8; 32], payload: &[u8]) -> AuraResult<()> {
        let hex_cid = hex::encode(cid);
        let prefix = &hex_cid[0..2];
        let dir_path = self.base_directory.join(prefix);
        fs::create_dir_all(&dir_path).map_err(|_| AuraError::DiskSpaceExhausted)?;

        let file_path = dir_path.join(&hex_cid);
        let mut file = OpenOptions::new()
            .write(true)
            .create(true)
            .truncate(true)
            .open(file_path)
            .map_err(|_| AuraError::DiskSpaceExhausted)?;

        file.write_all(payload).map_err(|_| AuraError::DiskSpaceExhausted)?;
        file.sync_all().map_err(|_| AuraError::WALFsyncFailed)?;
        Ok(())
    }

    pub fn read_chunk(&self, cid: &[u8; 32]) -> AuraResult<Vec<u8>> {
        let hex_cid = hex::encode(cid);
        let prefix = &hex_cid[0..2];
        let file_path = self.base_directory.join(prefix).join(&hex_cid);

        if !file_path.exists() {
            return Err(AuraError::ChunkNotFound);
        }

        fs::read(file_path).map_err(|_| AuraError::StorageReadTimeout)
    }
}