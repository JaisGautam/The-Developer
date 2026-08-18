use crate::stream::StreamPipeline;
use aura_core::AuraResult;

pub struct Client {
    pipeline: StreamPipeline,
}

impl Client {
    pub fn new() -> Self {
        Self {
            pipeline: StreamPipeline::new(),
        }
    }

    pub async fn process_data(&self, data: &[u8]) -> AuraResult<Vec<u8>> {
        let result = self.pipeline.process_stream(data).await?;
        Ok(result)
    }
}

impl Default for Client {
    fn default() -> Self {
        Self::new()
    }
}

pub struct AuraClient {
    inner: Client,
}

impl AuraClient {
    pub fn new() -> Self {
        Self {
            inner: Client::new(),
        }
    }

    pub async fn process_data(&self, data: &[u8]) -> AuraResult<Vec<u8>> {
        self.inner.process_data(data).await
    }
}

impl Default for AuraClient {
    fn default() -> Self {
        Self::new()
    }
}
