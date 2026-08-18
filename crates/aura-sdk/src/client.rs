//! Stream Upload/Download Client Methods.

use aura_core::AuraResult;
use super::stream::StreamPipeline;

pub struct AuraClient {
    pipeline: StreamPipeline,
}

impl AuraClient {
    pub fn new() -> Self {
        Self {
            pipeline: StreamPipeline::new(),
        }
    }

    pub fn upload_bytes(&self, data: &[u8]) -> AuraResult<([u8; 32], usize)> {
        let (cids, _chunks) = self.pipeline.process_stream(data);
        let root_cid = aura_crypto::compute_merkle_root(&cids);
        Ok((root_cid, cids.len()))
    }
}