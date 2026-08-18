//! Cryptographic S/Kademlia Proof-of-Work Puzzle Engine for Sybil Defense.

use aura_core::{AuraError, AuraResult};
use sha3::{Digest, Sha3_256};

pub fn verify_s_kademlia_puzzles(
    node_id: &[u8; 32],
    nonce: u64,
    c1_static_difficulty: u32,
    c2_dynamic_difficulty: u32,
) -> AuraResult<()> {
    let mut static_hasher = Sha3_256::new();
    static_hasher.update(node_id);
    let static_hash = static_hasher.finalize();

    if count_leading_zero_bits(&static_hash) < c1_static_difficulty {
        return Err(AuraError::SKademliaPuzzleFailed);
    }

    let mut dynamic_hasher = Sha3_256::new();
    dynamic_hasher.update(node_id);
    dynamic_hasher.update(&nonce.to_le_bytes());
    let dynamic_hash = dynamic_hasher.finalize();

    if count_leading_zero_bits(&dynamic_hash) < c2_dynamic_difficulty {
        return Err(AuraError::SKademliaPuzzleFailed);
    }

    Ok(())
}

pub fn mine_dynamic_nonce(node_id: &[u8; 32], c2_difficulty: u32) -> u64 {
    let mut nonce: u64 = 0;
    loop {
        let mut hasher = Sha3_256::new();
        hasher.update(node_id);
        hasher.update(&nonce.to_le_bytes());
        let hash = hasher.finalize();

        if count_leading_zero_bits(&hash) >= c2_difficulty {
            return nonce;
        }
        nonce = nonce.wrapping_add(1);
    }
}

fn count_leading_zero_bits(bytes: &[u8]) -> u32 {
    let mut count = 0;
    for byte in bytes {
        if *byte == 0 {
            count += 8;
        } else {
            count += byte.leading_zeros();
            break;
        }
    }
    count
}