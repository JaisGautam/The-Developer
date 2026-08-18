//! W3C-compliant Decentralized Identifier (did:aura) and Capability Models.

use serde::{Serialize, Deserialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct DidEntity {
    pub did_uri: String,
    pub public_key: [u8; 32],
    pub created_at_epoch_sec: u64,
}

impl DidEntity {
    pub fn new(public_key: [u8; 32], created_at_epoch_sec: u64) -> Self {
        let key_multibase = hex::encode(public_key);
        let did_uri = format!("did:aura:{}", key_multibase);
        Self {
            did_uri,
            public_key,
            created_at_epoch_sec,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CapabilityInvocation {
    pub issuer_did: String,
    pub subject_did: String,
    pub resource_urn: String,
    pub expiration_epoch_ms: u64,
    pub nonce: u64,
    pub issuer_signature: Vec<u8>,
}