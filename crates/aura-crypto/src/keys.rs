//! Ed25519 Identity Keypair generation, signing, and signature verification.

use aura_core::{AuraError, AuraResult};
use ed25519_dalek::{SigningKey, VerifyingKey, Signature, Signer, Verifier};
use rand::rngs::OsRng;
use zeroize::ZeroizeOnDrop;

#[derive(ZeroizeOnDrop)]
pub struct IdentityKeyPair {
    #[zeroize(skip)]
    pub verifying_key: VerifyingKey,
    secret_bytes: [u8; 32],
}

impl IdentityKeyPair {
    pub fn generate() -> Self {
        let mut csprng = OsRng;
        let signing_key = SigningKey::generate(&mut csprng);
        let verifying_key = signing_key.verifying_key();
        
        Self {
            verifying_key,
            secret_bytes: signing_key.to_bytes(),
        }
    }

    pub fn from_secret_bytes(secret: &[u8; 32]) -> Self {
        let signing_key = SigningKey::from_bytes(secret);
        let verifying_key = signing_key.verifying_key();

        Self {
            verifying_key,
            secret_bytes: *secret,
        }
    }

    pub fn public_key_bytes(&self) -> [u8; 32] {
        self.verifying_key.to_bytes()
    }

    pub fn sign(&self, message: &[u8]) -> Vec<u8> {
        let signing_key = SigningKey::from_bytes(&self.secret_bytes);
        let signature = signing_key.sign(message);
        signature.to_vec()
    }
}

pub fn verify_signature(public_key_bytes: &[u8; 32], message: &[u8], signature_bytes: &[u8]) -> AuraResult<()> {
    let verifying_key = VerifyingKey::from_bytes(public_key_bytes)
        .map_err(|_| AuraError::InvalidSignature)?;

    if signature_bytes.len() != 64 {
        return Err(AuraError::InvalidSignature);
    }

    let signature_array: &[u8; 64] = signature_bytes.try_into()
        .map_err(|_| AuraError::InvalidSignature)?;
    let signature = Signature::from_bytes(signature_array);

    verifying_key.verify(message, &signature)
        .map_err(|_| AuraError::InvalidSignature)
}