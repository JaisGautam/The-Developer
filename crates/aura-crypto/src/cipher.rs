//! Authenticated Symmetric Payload Encryption via ChaCha20-Poly1305.

use aura_core::{AuraError, AuraResult};
use chacha20poly1305::{
    aead::{Aead, KeyInit},
    ChaCha20Poly1305, Nonce
};
use rand::RngCore;

pub const NONCE_SIZE_BYTES: usize = 12;

pub fn encrypt_payload(symmetric_key: &[u8; 32], plaintext: &[u8]) -> AuraResult<Vec<u8>> {
    let cipher = ChaCha20Poly1305::new(symmetric_key.into());
    let mut nonce_bytes = [0u8; NONCE_SIZE_BYTES];
    rand::rngs::OsRng.fill_bytes(&mut nonce_bytes);
    
    let nonce = Nonce::from_slice(&nonce_bytes);
    let ciphertext = cipher.encrypt(nonce, plaintext)
        .map_err(|_| AuraError::CorruptedBlockChecksum)?;

    let mut output = Vec::with_capacity(NONCE_SIZE_BYTES + ciphertext.len());
    output.extend_from_slice(&nonce_bytes);
    output.extend_from_slice(&ciphertext);

    Ok(output)
}

pub fn decrypt_payload(symmetric_key: &[u8; 32], encrypted_data: &[u8]) -> AuraResult<Vec<u8>> {
    if encrypted_data.len() <= NONCE_SIZE_BYTES {
        return Err(AuraError::FrameUnderflow);
    }

    let (nonce_bytes, ciphertext) = encrypted_data.split_at(NONCE_SIZE_BYTES);
    let cipher = ChaCha20Poly1305::new(symmetric_key.into());
    let nonce = Nonce::from_slice(nonce_bytes);

    cipher.decrypt(nonce, ciphertext)
        .map_err(|_| AuraError::CorruptedBlockChecksum)
}