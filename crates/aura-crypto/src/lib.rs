//! # AURA Cryptography Crate

pub mod keys;
pub mod hashing;
pub mod cipher;
pub mod s_kademlia;

pub use keys::{IdentityKeyPair, verify_signature};
pub use hashing::{compute_blake3_cid, compute_blake3_mac, compute_merkle_root};
pub use cipher::{encrypt_payload, decrypt_payload};
pub use s_kademlia::{verify_s_kademlia_puzzles, mine_dynamic_nonce};