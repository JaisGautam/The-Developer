//! Routing Table Peer Node Entity with S/Kademlia and AS Diversity Metrics.

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PeerEntity {
    pub node_id: [u8; 32],
    pub multiaddrs: Vec<String>,
    pub s_kademlia_nonce: u64,
    pub as_number: u32,
    pub reputation_score_bits: u32,
    pub last_seen_epoch_ms: u64,
}

impl PeerEntity {
    pub fn reputation_score(&self) -> f32 {
        f32::from_bits(self.reputation_score_bits)
    }

    pub fn set_reputation_score(&mut self, score: f32) {
        self.reputation_score_bits = score.to_bits();
    }
}