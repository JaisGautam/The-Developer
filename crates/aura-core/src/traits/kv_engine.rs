use async_trait::async_trait;
use crate::errors::AuraResult;
#[async_trait]
pub trait KVEngine: Send + Sync {
    async fn put(&self, cf: &str, key: &[u8], value: &[u8]) -> AuraResult<()>;
    async fn get(&self, cf: &str, key: &[u8]) -> AuraResult<Option<Vec<u8>>>;
    async fn delete(&self, cf: &str, key: &[u8]) -> AuraResult<()>;
    async fn flush_durable(&self) -> AuraResult<()>;
}
