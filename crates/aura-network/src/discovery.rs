use aura_data_model::PeerEntity;
use std::collections::HashMap;

pub struct Discovery {
    self_node_id: Vec<u8>,
    peers: HashMap<Vec<u8>, PeerEntity>,
}

impl Discovery {
    pub fn new(self_node_id: Vec<u8>) -> Self {
        Self {
            self_node_id,
            peers: HashMap::new(),
        }
    }

    pub fn xor_distance(&self, a: &[u8], b: &[u8]) -> Vec<u8> {
        a.iter().zip(b.iter()).map(|(x, y)| x ^ y).collect()
    }

    pub fn find_peers(&self) -> Vec<PeerEntity> {
        self.peers.values().cloned().collect()
    }
}
