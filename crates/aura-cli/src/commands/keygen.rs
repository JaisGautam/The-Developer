//! Keypair Generation & DID Exporter Command.

use aura_crypto::IdentityKeyPair;
use aura_data_model::DidEntity;

pub fn execute_keygen() {
    let keypair = IdentityKeyPair::generate();
    let did = DidEntity::new(keypair.public_key_bytes(), 1700000000);

    println!("========================================");
    println!("🔑 AURA Protocol New Identity Generated");
    println!("========================================");
    println!("DID URI:     {}", did.did_uri);
    println!("Public Key:  {}", hex::encode(did.public_key));
    println!("========================================");
}