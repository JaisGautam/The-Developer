//! File Manifest and Rabin CDC Merkle Tree Layout.

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct FileManifestEntity {
    pub root_cid: [u8; 32],
    pub file_name: String,
    pub total_size_bytes: u64,
    pub chunk_cids: Vec<[u8; 32]>,
    pub owner_did: String,
    pub mode_permissions: u32,
    pub created_at_epoch_sec: u64,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct DirectoryNodeEntity {
    pub node_cid: [u8; 32],
    pub is_leaf: bool,
    pub entry_names: Vec<String>,
    pub child_cids: Vec<[u8; 32]>,
}