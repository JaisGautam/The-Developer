//! Identity Management Service.

use aura_crypto::IdentityKeyPair;
use aura_data_model::DidEntity;

pub struct IdentityService {
    keypair: IdentityKeyPair,
    did_entity: DidEntity,
}

impl IdentityService {
    pub fn new(keypair: IdentityKeyPair) -> Self {
        let did_entity = DidEntity::new(keypair.public_key_bytes(), 1700000000);
        Self { keypair, did_entity }
    }

    pub fn did_entity(&self) -> &DidEntity {
        &self.did_entity
    }

    pub fn keypair(&self) -> &IdentityKeyPair {
        &self.keypair
    }
}