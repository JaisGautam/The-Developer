//! Master Dual-Channel System Events Catalog.

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum CriticalEvent {
    ChunkCorrupted {
        cid: [u8; 32],
        reporting_peer: [u8; 32],
    },
    ReplicationDeficit {
        cid: [u8; 32],
        current_replicas: u8,
        target_replicas: u8,
    },
    RepairStarted {
        task_id: [u8; 32],
        cid: [u8; 32],
        target_peer: [u8; 32],
    },
    RepairFinished {
        task_id: [u8; 32],
        success: bool,
    },
    PeerBanned {
        peer_id: [u8; 32],
        reason_code: u32,
    },
    StorageDiskError {
        error_code: u32,
        path: String,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum TelemetryEvent {
    ChunkStored {
        cid: [u8; 32],
        size_bytes: u32,
        duration_ms: u32,
    },
    PeerJoined {
        peer_id: [u8; 32],
        multiaddr: String,
    },
    PeerLeft {
        peer_id: [u8; 32],
    },
    DirectoryUpdated {
        path: String,
        new_root_cid: [u8; 32],
    },
    StateTransition {
        previous_state: String,
        new_state: String,
    },
}