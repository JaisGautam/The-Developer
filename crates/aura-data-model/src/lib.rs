//! # AURA Data Model Crate

pub mod did;
pub mod peer;
pub mod chunk;
pub mod manifest;
pub mod events;

pub use did::{DidEntity, CapabilityInvocation};
pub use peer::PeerEntity;
pub use chunk::ChunkEntity;
pub use manifest::{FileManifestEntity, DirectoryNodeEntity};
pub use events::{CriticalEvent, TelemetryEvent};


#[cfg(test)]
mod tests {
    use super::*;

    // ========== ChunkEntity tests ==========

    #[test]
    fn test_chunk_entity_new() {
        let cid = [1u8; 32];
        let chunk = ChunkEntity::new(cid, 1024, 1700000000);
        assert_eq!(chunk.cid_blake3, cid);
        assert_eq!(chunk.size_bytes, 1024);
        assert_eq!(chunk.reference_count, 1);
        assert_eq!(chunk.created_at_epoch_sec, 1700000000);
    }

    #[test]
    fn test_chunk_entity_equality() {
        let c1 = ChunkEntity::new([1u8; 32], 100, 1000);
        let c2 = ChunkEntity::new([1u8; 32], 100, 1000);
        let c3 = ChunkEntity::new([2u8; 32], 100, 1000);
        assert_eq!(c1, c2);
        assert_ne!(c1, c3);
    }

    // ========== DidEntity tests ==========

    #[test]
    fn test_did_entity_new() {
        let pubkey = [3u8; 32];
        let did = DidEntity::new(pubkey, 1700000000);
        assert_eq!(did.public_key, pubkey);
        assert_eq!(did.created_at_epoch_sec, 1700000000);
        assert!(did.did_uri.starts_with("did:aura:"));
        // hex encoding 32 bytes = 64 hex chars
        assert_eq!(did.did_uri.len(), "did:aura:".len() + 64);
    }

    #[test]
    fn test_did_entity_deterministic() {
        let pubkey = [5u8; 32];
        let d1 = DidEntity::new(pubkey, 1000);
        let d2 = DidEntity::new(pubkey, 2000);
        // Same public key -> same DID URI
        assert_eq!(d1.did_uri, d2.did_uri);
    }

    #[test]
    fn test_capability_invocation() {
        let cap = CapabilityInvocation {
            issuer_did: "did:aura:issuer".into(),
            subject_did: "did:aura:subject".into(),
            resource_urn: "urn:aura:chunk:abc".into(),
            expiration_epoch_ms: 1700000000000,
            nonce: 42,
            issuer_signature: vec![1, 2, 3, 4],
        };
        assert_eq!(cap.issuer_did, "did:aura:issuer");
        assert_eq!(cap.nonce, 42);
        assert_eq!(cap.issuer_signature.len(), 4);
    }

    // ========== PeerEntity tests ==========

    #[test]
    fn test_peer_entity_reputation_roundtrip() {
        let mut peer = PeerEntity {
            node_id: [1u8; 32],
            multiaddrs: vec!["/ip4/127.0.0.1/tcp/4001".into()],
            s_kademlia_nonce: 12345,
            as_number: 64512,
            reputation_score_bits: 0,
            last_seen_epoch_ms: 1700000000000,
        };
        peer.set_reputation_score(0.75);
        assert!((peer.reputation_score() - 0.75).abs() < f32::EPSILON);
    }

    #[test]
    fn test_peer_entity_reputation_zero() {
        let mut peer = PeerEntity {
            node_id: [2u8; 32],
            multiaddrs: vec![],
            s_kademlia_nonce: 0,
            as_number: 0,
            reputation_score_bits: 0,
            last_seen_epoch_ms: 0,
        };
        peer.set_reputation_score(0.0);
        assert_eq!(peer.reputation_score(), 0.0);
    }

    #[test]
    fn test_peer_entity_equality() {
        let p1 = PeerEntity {
            node_id: [1u8; 32],
            multiaddrs: vec!["/ip4/1.1.1.1".into()],
            s_kademlia_nonce: 1,
            as_number: 1,
            reputation_score_bits: 0,
            last_seen_epoch_ms: 100,
        };
        let p2 = p1.clone();
        assert_eq!(p1, p2);
    }

    // ========== FileManifestEntity tests ==========

    #[test]
    fn test_file_manifest_entity() {
        let manifest = FileManifestEntity {
            root_cid: [9u8; 32],
            file_name: "hello.txt".into(),
            total_size_bytes: 1024,
            chunk_cids: vec![[1u8; 32], [2u8; 32]],
            owner_did: "did:aura:owner".into(),
            mode_permissions: 0o644,
            created_at_epoch_sec: 1700000000,
        };
        assert_eq!(manifest.file_name, "hello.txt");
        assert_eq!(manifest.chunk_cids.len(), 2);
        assert_eq!(manifest.mode_permissions, 0o644);
    }

    #[test]
    fn test_directory_node_entity() {
        let node = DirectoryNodeEntity {
            node_cid: [7u8; 32],
            is_leaf: true,
            entry_names: vec!["a.txt".into(), "b.txt".into()],
            child_cids: vec![[1u8; 32], [2u8; 32]],
        };
        assert!(node.is_leaf);
        assert_eq!(node.entry_names.len(), 2);
        assert_eq!(node.child_cids.len(), 2);
    }

    // ========== Event tests ==========

    #[test]
    fn test_critical_event_chunk_corrupted() {
        let ev = CriticalEvent::ChunkCorrupted {
            cid: [1u8; 32],
            reporting_peer: [2u8; 32],
        };
        match ev {
            CriticalEvent::ChunkCorrupted { cid, reporting_peer } => {
                assert_eq!(cid, [1u8; 32]);
                assert_eq!(reporting_peer, [2u8; 32]);
            }
            _ => panic!("Wrong variant"),
        }
    }

    #[test]
    fn test_critical_event_repair_finished() {
        let ev = CriticalEvent::RepairFinished {
            task_id: [3u8; 32],
            success: true,
        };
        match ev {
            CriticalEvent::RepairFinished { success, .. } => assert!(success),
            _ => panic!("Wrong variant"),
        }
    }

    #[test]
    fn test_telemetry_event_peer_joined() {
        let ev = TelemetryEvent::PeerJoined {
            peer_id: [4u8; 32],
            multiaddr: "/ip4/10.0.0.1/tcp/4001".into(),
        };
        match ev {
            TelemetryEvent::PeerJoined { multiaddr, .. } => {
                assert_eq!(multiaddr, "/ip4/10.0.0.1/tcp/4001");
            }
            _ => panic!("Wrong variant"),
        }
    }

    #[test]
    fn test_telemetry_event_state_transition() {
        let ev = TelemetryEvent::StateTransition {
            previous_state: "Init".into(),
            new_state: "Ready".into(),
        };
        match ev {
            TelemetryEvent::StateTransition { previous_state, new_state } => {
                assert_eq!(previous_state, "Init");
                assert_eq!(new_state, "Ready");
            }
            _ => panic!("Wrong variant"),
        }
    }

    // ========== Serialization tests ==========

    #[test]
    fn test_chunk_entity_serialization() {
        let chunk = ChunkEntity::new([1u8; 32], 512, 1000);
        let json = serde_json::to_string(&chunk).expect("serialize failed");
        let deserialized: ChunkEntity = serde_json::from_str(&json).expect("deserialize failed");
        assert_eq!(chunk, deserialized);
    }

    #[test]
    fn test_peer_entity_serialization() {
        let peer = PeerEntity {
            node_id: [1u8; 32],
            multiaddrs: vec!["/ip4/1.1.1.1".into()],
            s_kademlia_nonce: 42,
            as_number: 1,
            reputation_score_bits: 0,
            last_seen_epoch_ms: 100,
        };
        let json = serde_json::to_string(&peer).expect("serialize failed");
        let deserialized: PeerEntity = serde_json::from_str(&json).expect("deserialize failed");
        assert_eq!(peer, deserialized);
    }
}