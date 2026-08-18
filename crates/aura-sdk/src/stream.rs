//! Async Rabin CDC Streaming Pipeline.

use aura_storage::RabinChunker;
use aura_crypto::compute_blake3_cid;

pub struct StreamPipeline {
    chunker: RabinChunker,
}

impl StreamPipeline {
    pub fn new() -> Self {
        Self {
            chunker: RabinChunker::new(),
        }
    }

    pub fn process_stream(&self, data: &[u8]) -> (Vec<[u8; 32]>, Vec<Vec<u8>>) {
        let raw_chunks = self.chunker.chunk_stream(data);
        let mut cids = Vec::with_capacity(raw_chunks.len());

        for chunk in &raw_chunks {
            cids.push(compute_blake3_cid(chunk));
        }

        (cids, raw_chunks)
    }
}