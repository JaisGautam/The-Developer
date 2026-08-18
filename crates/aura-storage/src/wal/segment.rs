//! Segmented WAL File Rotator manager.

use std::path::{Path, PathBuf};

pub struct WalSegmentManager {
    directory: PathBuf,
}

impl WalSegmentManager {
    pub fn new<P: AsRef<Path>>(directory: P) -> Self {
        Self {
            directory: directory.as_ref().to_path_buf(),
        }
    }

    pub fn get_segment_path(&self, sequence: u64) -> PathBuf {
        let filename = format!("wal.{:016x}.log", sequence);
        self.directory.join(filename)
    }

    pub fn get_active_wal_path(&self) -> PathBuf {
        self.directory.join("active.wal")
    }
}