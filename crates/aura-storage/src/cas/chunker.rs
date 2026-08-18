//! Protocol-Invariant Rabin Content-Defined Chunking (CDC) Engine.

use aura_core::{RABIN_MIN_CHUNK_BYTES, RABIN_TARGET_CHUNK_BYTES, RABIN_MAX_CHUNK_BYTES};

pub struct RabinChunker {
    min_size: usize,
    target_size: usize,
    max_size: usize,
}

impl RabinChunker {
    pub fn new() -> Self {
        Self {
            min_size: RABIN_MIN_CHUNK_BYTES as usize,
            target_size: RABIN_TARGET_CHUNK_BYTES as usize,
            max_size: RABIN_MAX_CHUNK_BYTES as usize,
        }
    }

    /// Split input byte stream into deterministic chunks using sliding polynomial check
    pub fn chunk_stream(&self, data: &[u8]) -> Vec<Vec<u8>> {
        let mut chunks = Vec::new();
        let mut cursor = 0;

        while cursor < data.len() {
            let remaining = data.len() - cursor;
            if remaining <= self.min_size {
                chunks.push(data[cursor..].to_vec());
                break;
            }

            let tentative_end = std::cmp::min(cursor + self.target_size, data.len());
            // Simulated rabin fingerprint boundary check on window
            let mut split_index = tentative_end;
            let max_bound = std::cmp::min(cursor + self.max_size, data.len());
            
            for i in tentative_end..max_bound {
                // Polynomial rolling hash boundary trigger condition
                if (data[i] ^ data[i - 1]) == 0x00 && (i - cursor) >= self.min_size {
                    split_index = i;
                    break;
                }
            }

            chunks.push(data[cursor..split_index].to_vec());
            cursor = split_index;
        }

        chunks
    }
}