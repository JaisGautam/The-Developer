//! BLAKE3 Content-Addressing and Cryptographic Hash Utilities.

pub fn compute_blake3_cid(data: &[u8]) -> [u8; 32] {
    let hash = blake3::hash(data);
    *hash.as_bytes()
}

pub fn compute_blake3_mac(key: &[u8; 32], data: &[u8]) -> [u8; 32] {
    let hash = blake3::keyed_hash(key, data);
    *hash.as_bytes()
}

pub fn compute_merkle_root(child_cids: &[[u8; 32]]) -> [u8; 32] {
    if child_cids.is_empty() {
        return [0u8; 32];
    }
    if child_cids.len() == 1 {
        return child_cids[0];
    }

    let mut hasher = blake3::Hasher::new();
    for cid in child_cids {
        hasher.update(cid);
    }
    *hasher.finalize().as_bytes()
}