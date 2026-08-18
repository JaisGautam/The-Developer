use async_trait::async_trait;
use crate::errors::AuraResult;
#[async_trait]
pub trait NetworkService: Send + Sync {
    async fn broadcast(&self, topic: &str, payload: &[u8]) -> AuraResult<()>;
    async fn send_direct(&self, peer_id: &[u8; 32], payload: &[u8]) -> AuraResult<Vec<u8>>;
    async fn lookup_dht(&self, target: &[u8; 32]) -> AuraResult<Vec<[u8; 32]>>;
}
