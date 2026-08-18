use serde::{Serialize, Deserialize};
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct CapabilityToken {
    pub issuer_did: String,
    pub subject_did: String,
    pub resource_urn: String,
    pub expiration_epoch_ms: u64,
    pub nonce: u64,
    pub signature: Vec<u8>,
}
impl CapabilityToken {
    pub fn is_expired(&self, current_time_ms: u64) -> bool {
        current_time_ms >= self.expiration_epoch_ms
    }
    pub fn compute_token_hash(&self) -> [u8; 32] {
        let mut hasher = blake3::Hasher::new();
        hasher.update(self.issuer_did.as_bytes());
        hasher.update(self.subject_did.as_bytes());
        hasher.update(self.resource_urn.as_bytes());
        hasher.update(&self.expiration_epoch_ms.to_le_bytes());
        hasher.update(&self.nonce.to_le_bytes());
        *hasher.finalize().as_bytes()
    }
}
