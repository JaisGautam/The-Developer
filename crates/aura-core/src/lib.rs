//! AURA Core Crate
pub mod constants;
pub mod errors;
pub mod state;
pub mod capabilities;
pub mod traits;
pub use constants::*;
pub use errors::{AuraError, AuraResult};
pub use state::NodeState;
pub use capabilities::CapabilityToken;
pub use traits::{KVEngine, JournalEngine, NetworkService};

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::Duration;

    // ========== Error tests ==========

    #[test]
    fn test_error_is_retryable() {
        assert!(AuraError::Timeout(Duration::from_secs(5)).is_retryable());
        assert!(AuraError::Unavailable("db down".into()).is_retryable());
        assert!(AuraError::ResourceExhausted("memory".into()).is_retryable());
        assert!(AuraError::Network("timeout".into()).is_retryable());
        assert!(!AuraError::NotFound("missing".into()).is_retryable());
        assert!(!AuraError::InvalidInput("bad".into()).is_retryable());
    }

    #[test]
    fn test_error_constructors() {
        let e = AuraError::internal("boom");
        assert!(matches!(e, AuraError::Internal(_)));

        let e = AuraError::not_found("thing");
        assert!(matches!(e, AuraError::NotFound(_)));

        let e = AuraError::invalid_input("bad data");
        assert!(matches!(e, AuraError::InvalidInput(_)));
    }

    #[test]
    fn test_error_display() {
        let e = AuraError::InvalidSignature;
        assert_eq!(format!("{}", e), "Invalid cryptographic signature");

        let e = AuraError::FrameUnderflow;
        assert_eq!(format!("{}", e), "Frame underflow");
    }

    // ========== NodeState tests ==========

    #[test]
    fn test_node_state_write_allowed() {
        assert!(NodeState::Ready.is_write_allowed());
        assert!(NodeState::Degraded { failed_services: vec![] }.is_write_allowed());
        assert!(!NodeState::Init.is_write_allowed());
        assert!(!NodeState::Replaying.is_write_allowed());
        assert!(!NodeState::ShuttingDown.is_write_allowed());
    }

    #[test]
    fn test_node_state_is_degraded() {
        assert!(NodeState::Degraded { failed_services: vec!["storage".into()] }.is_degraded());
        assert!(!NodeState::Ready.is_degraded());
        assert!(!NodeState::Init.is_degraded());
    }

    #[test]
    fn test_node_state_equality() {
        assert_eq!(NodeState::Ready, NodeState::Ready);
        assert_ne!(NodeState::Ready, NodeState::Init);
        let d1 = NodeState::Degraded { failed_services: vec!["a".into()] };
        let d2 = NodeState::Degraded { failed_services: vec!["a".into()] };
        assert_eq!(d1, d2);
    }

    // ========== Constants tests ==========

    #[test]
    fn test_constants_are_sane() {
        assert_eq!(AURA_MAGIC_BYTES, [0x41, 0x55, 0x52, 0x41]); // "AURA"
        assert_eq!(WAL_HEADER_SIZE_BYTES, 48);
        assert_eq!(WIRE_HEADER_SIZE_BYTES, 24);
        assert!(MAX_PAYLOAD_BOUND_BYTES > 0);
        assert!(RABIN_MIN_CHUNK_BYTES < RABIN_TARGET_CHUNK_BYTES);
        assert!(RABIN_TARGET_CHUNK_BYTES < RABIN_MAX_CHUNK_BYTES);
        assert!(DEFAULT_MAX_ACTIVE_PEERS > 0);
        assert!(DEFAULT_P2P_CONNECT_TIMEOUT_MS > 0);
    }

    #[test]
    fn test_wal_magic_matches_aura() {
        assert_eq!(WAL_FILE_MAGIC, AURA_MAGIC_BYTES);
    }

    // ========== AuraResult tests ==========

    #[test]
    fn test_aura_result_ok() {
        let r: AuraResult<i32> = Ok(42);
        assert!(r.is_ok());
        assert_eq!(r.unwrap(), 42);
    }

    #[test]
    fn test_aura_result_err() {
        let r: AuraResult<i32> = Err(AuraError::NotFound("x".into()));
        assert!(r.is_err());
    }
}