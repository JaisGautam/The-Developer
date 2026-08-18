//! S/Kademlia Routing Table & Bucket Maintenance.

use std::collections::HashMap;
use aura_data_model::PeerEntity;

pub struct SKademliaRoutingTable {
    self_node_id: [u8; 32],
    buckets: HashMap<usize, Vec<PeerEntity>>,
}

impl SKademliaRoutingTable {
    pub fn new(self_node_id: [u8; 32]) -> Self {
        Self {
            self_node_id,
            buckets: HashMap::new(),
        }
    }

    pub fn insert_peer(&mut self, peer: PeerEntity) {
        let distance = self.xor_distance(&self_node_id, &peer.node_id);
        let bucket_index = self.lzcnt(distance);
        
        let bucket = self.buckets.entry(bucket_index).or_default();
        if !bucket.iter().any(|p| p.node_id == peer.node_id) {
            if bucket.len() < 20 {
                bucket.push(peer);
            }
        }
    }

    fn xor_distance(&self, a: &[u8; 32], b: &[u8; 32]) -> [u8; 32] {
        let mut dist = [0u8; 32];
        for i in 0..32 {
            dist[i] = a[i] ^ b[i];
        }
        dist
    }

    fn lzcnt(&self, distance: [u8; 32]) -> usize {
        let mut count = 0;
        for byte in distance {
            if byte == 0 {
                count += 8;
            } else {
                count += byte.leading_zeros() as usize;
                break;
            }
        }
        count
    }
}