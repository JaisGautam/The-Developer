use async_trait::async_trait;
use crate::errors::AuraResult;
#[async_trait]
pub trait JournalEngine: Send + Sync {
    async fn append_entry(&self, entry_type: u16, payload: &[u8]) -> AuraResult<u64>;
    async fn sync_durable(&self) -> AuraResult<()>;
    async fn truncate_before(&self, sequence_id: u64) -> AuraResult<()>;
}
