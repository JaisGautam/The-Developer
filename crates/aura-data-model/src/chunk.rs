//! Content-Addressed Storage (CAS) Chunk Entity Structure.

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ChunkEntity {
    pub cid_blake3: [u8; 32],
    pub size_bytes: u32,
    pub reference_count: u64,
    pub created_at_epoch_sec: u64,
}

impl ChunkEntity {
    pub fn new(cid_blake3: [u8; 32], size_bytes: u32, timestamp_sec: u64) -> Self {
        Self {
            cid_blake3,
            size_bytes,
            reference_count: 1,
            created_at_epoch_sec: timestamp_sec,
        }
    }
}