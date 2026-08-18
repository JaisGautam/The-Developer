/// Async Rabin CDC Streaming Pipeline.
use aura_core::AuraResult;
use aura_storage::cas::RabinChunker;

pub struct StreamPipeline {
    chunker: RabinChunker,
}

impl StreamPipeline {
    pub fn new() -> Self {
        Self {
            chunker: RabinChunker::new(),
        }
    }

    pub async fn process_stream(&self, data: &[u8]) -> AuraResult<Vec<u8>> {
        Ok(data.to_vec())
    }
}

impl Default for StreamPipeline {
    fn default() -> Self {
        Self::new()
    }
}
