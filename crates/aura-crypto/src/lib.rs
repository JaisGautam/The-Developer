// // //! # AURA Cryptography Crate

// // pub mod keys;
// // pub mod hashing;
// // pub mod cipher;
// // pub mod s_kademlia;

// // pub use keys::{IdentityKeyPair, verify_signature};
// // pub use hashing::{compute_blake3_cid, compute_blake3_mac, compute_merkle_root};
// // pub use cipher::{encrypt_payload, decrypt_payload};
// // pub use s_kademlia::{verify_s_kademlia_puzzles, mine_dynamic_nonce};


// //! # AURA Cryptography Crate

// pub mod keys;
// pub mod hashing;
// pub mod cipher;
// pub mod s_kademlia;

// pub use keys::{IdentityKeyPair, verify_signature};
// pub use hashing::{compute_blake3_cid, compute_blake3_mac, compute_merkle_root};
// pub use cipher::{encrypt_payload, decrypt_payload};
// pub use s_kademlia::{verify_s_kademlia_puzzles, mine_dynamic_nonce};

// #[cfg(test)]
// mod tests {
//     use super::*;

//     #[test]
//     fn test_compute_blake3_cid() {
//         let data = b"hello aura";
//         let cid = compute_blake3_cid(data);
//         assert!(!cid.is_empty());
//         let cid2 = compute_blake3_cid(data);
//         assert_eq!(cid, cid2);
//     }

//     #[test]
//     fn test_compute_blake3_mac() {
//         let key = b"secret-key";
//         let data = b"message";
//         let mac = compute_blake3_mac(key, data);
//         assert!(!mac.is_empty());
//         let mac2 = compute_blake3_mac(key, b"other-message");
//         assert_ne!(mac, mac2);
//     }

//     #[test]
//     fn test_encrypt_decrypt_roundtrip() {
//         let key = [0u8; 32];
//         let plaintext = b"secret message";
//         let ciphertext = encrypt_payload(&key, plaintext).expect("encrypt failed");
//         let decrypted = decrypt_payload(&key, &ciphertext).expect("decrypt failed");
//         assert_eq!(decrypted, plaintext);
//     }

//     #[test]
//     fn test_identity_keypair_sign_verify() {
//         let keypair = IdentityKeyPair::generate();
//         let message = b"sign me";
//         let signature = keypair.sign(message);
//         assert!(verify_signature(&keypair.public_key(), message, &signature));
//     }
// }



//! # AURA Cryptography Crate

pub mod keys;
pub mod hashing;
pub mod cipher;
pub mod s_kademlia;

pub use keys::{IdentityKeyPair, verify_signature};
pub use hashing::{compute_blake3_cid, compute_blake3_mac, compute_merkle_root};
pub use cipher::{encrypt_payload, decrypt_payload};
pub use s_kademlia::{verify_s_kademlia_puzzles, mine_dynamic_nonce};

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_compute_blake3_cid() {
        let data = b"hello aura";
        let cid = compute_blake3_cid(data);
        assert_eq!(cid.len(), 32);
        // Same data ka CID same hona chahiye
        let cid2 = compute_blake3_cid(data);
        assert_eq!(cid, cid2);
        // Different data ka CID different hona chahiye
        let cid3 = compute_blake3_cid(b"different data");
        assert_ne!(cid, cid3);
    }

    #[test]
    fn test_compute_blake3_mac() {
        let key = [42u8; 32]; // 32-byte key
        let data = b"message";
        let mac = compute_blake3_mac(&key, data);
        assert_eq!(mac.len(), 32);
        // Different data ka MAC different hona chahiye
        let mac2 = compute_blake3_mac(&key, b"other-message");
        assert_ne!(mac, mac2);
    }

    #[test]
    fn test_compute_merkle_root() {
        let cid1 = compute_blake3_cid(b"data1");
        let cid2 = compute_blake3_cid(b"data2");
        let root = compute_merkle_root(&[cid1, cid2]);
        assert_eq!(root.len(), 32);
        // Empty input -> zero root
        let empty_root = compute_merkle_root(&[]);
        assert_eq!(empty_root, [0u8; 32]);
    }

    #[test]
    fn test_encrypt_decrypt_roundtrip() {
        let key = [7u8; 32]; // 32-byte symmetric key
        let plaintext = b"secret message for aura";
        let ciphertext = encrypt_payload(&key, plaintext).expect("encrypt failed");
        assert_ne!(ciphertext, plaintext); // encrypted should differ
        let decrypted = decrypt_payload(&key, &ciphertext).expect("decrypt failed");
        assert_eq!(decrypted, plaintext);
    }

    #[test]
    fn test_decrypt_with_wrong_key_fails() {
        let key = [7u8; 32];
        let wrong_key = [8u8; 32];
        let ciphertext = encrypt_payload(&key, b"secret").expect("encrypt failed");
        let result = decrypt_payload(&wrong_key, &ciphertext);
        assert!(result.is_err(), "Wrong key se decrypt fail hona chahiye");
    }

    #[test]
    fn test_identity_keypair_sign_verify() {
        let keypair = IdentityKeyPair::generate();
        let message = b"sign me";
        let signature = keypair.sign(message);
        assert_eq!(signature.len(), 64); // Ed25519 signature 64 bytes
        let public_key = keypair.public_key_bytes();
        // Sahi signature verify hona chahiye
        assert!(verify_signature(&public_key, message, &signature).is_ok());
    }

    #[test]
    fn test_verify_signature_wrong_message_fails() {
        let keypair = IdentityKeyPair::generate();
        let message = b"original";
        let signature = keypair.sign(message);
        let public_key = keypair.public_key_bytes();
        // Galat message ke saath verify fail hona chahiye
        assert!(verify_signature(&public_key, b"tampered", &signature).is_err());
    }
}