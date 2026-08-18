//! Unified, crate-wide error taxonomy for AURA.

use std::time::Duration;
use thiserror::Error;

/// The canonical error type returned by fallible AURA operations that span
/// multiple subsystems.
#[derive(Debug, Error)]
pub enum AuraError {
    #[error("Payload bounds exceeded")]
    PayloadBoundsExceeded,
    #[error("Peer unreachable")]
    PeerUnreachable,
    #[error("Path not found")]
    PathNotFound,
    #[error("Invalid magic header")]
    InvalidMagicHeader,
    #[error("Unsupported protocol version")]
    UnsupportedProtocolVersion,
    /// Wraps standard I/O errors.
    #[error("I/O error: {0}")]
    Io(#[from] std::io::Error),

    /// A serialization or deserialization failure occurred.
    #[error("serialization error: {0}")]
    Serialization(String),

    /// A cryptographic operation failed.
    #[error("cryptographic error: {0}")]
    Crypto(String),

    /// A storage-layer operation failed.
    #[error("storage error: {0}")]
    Storage(String),

    /// A networking-layer operation failed.
    #[error("network error: {0}")]
    Network(String),

    /// The requested entity, record, or resource could not be located.
    #[error("entity not found: {0}")]
    NotFound(String),

    /// The caller supplied structurally or semantically invalid input.
    #[error("invalid input: {0}")]
    InvalidInput(String),

    /// An operation exceeded its allotted deadline.
    #[error("operation timed out after {0:?}")]
    Timeout(Duration),

    /// The caller is not authorized to perform the requested operation.
    #[error("permission denied: {0}")]
    PermissionDenied(String),

    /// A finite system resource has been exhausted.
    #[error("resource exhausted: {0}")]
    ResourceExhausted(String),

    /// An invariant that the system assumes to always hold was violated.
    #[error("internal invariant violated: {0}")]
    Internal(String),

    /// A dependent service is temporarily unavailable.
    #[error("service unavailable: {0}")]
    Unavailable(String),

    /// A configuration value was missing or malformed.
    #[error("configuration error: {0}")]
    Config(String),

    /// A concurrency conflict was detected.
    #[error("concurrency conflict: {0}")]
    Conflict(String),

    /// Operation was cancelled.
    #[error("operation cancelled: {0}")]
    Cancelled(String),

    /// Invalid cryptographic signature encountered.
    #[error("Invalid cryptographic signature")]
    InvalidSignature,

    /// Corrupted block checksum detected.
    #[error("Corrupted block checksum")]
    CorruptedBlockChecksum,

    /// Frame underflow condition occurred.
    #[error("Frame underflow")]
    FrameUnderflow,

    /// S/Kademlia puzzle verification failed.
    #[error("S/Kademlia puzzle verification failed")]
    SKademliaPuzzleFailed,

    /// UUID parsing failure.
    #[error("UUID parse error: {0}")]
    Uuid(#[from] uuid::Error),

    // ========== WAL & Storage Errors ==========
    /// WAL magic mismatch error
    #[error("WAL magic mismatch")]
    WALMagicMismatch,

    /// WAL fsync failed error
    #[error("WAL fsync failed")]
    WALFsyncFailed,

    /// Chunk not found error
    #[error("Chunk not found")]
    ChunkNotFound,

    /// Storage read timeout error
    #[error("Storage read timeout")]
    StorageReadTimeout,

    /// Disk space exhausted error
    #[error("Disk space exhausted")]
    DiskSpaceExhausted,
}

impl AuraError {
    /// Returns `true` if the error represents a condition that is generally
    /// safe to retry (transient), as opposed to a permanent failure.
    #[must_use]
    pub fn is_retryable(&self) -> bool {
        matches!(
            self,
            AuraError::Timeout(_)
                | AuraError::Unavailable(_)
                | AuraError::ResourceExhausted(_)
                | AuraError::Network(_)
        )
    }

    /// Constructs an [`AuraError::Internal`] from any `Display`-able value.
    pub fn internal(msg: impl Into<String>) -> Self {
        AuraError::Internal(msg.into())
    }

    /// Constructs an [`AuraError::NotFound`] from any `Display`-able value.
    pub fn not_found(msg: impl Into<String>) -> Self {
        AuraError::NotFound(msg.into())
    }

    /// Constructs an [`AuraError::InvalidInput`] from any `Display`-able value.
    pub fn invalid_input(msg: impl Into<String>) -> Self {
        AuraError::InvalidInput(msg.into())
    }
}

/// Convenience alias used pervasively across the AURA workspace.
pub type AuraResult<T> = std::result::Result<T, AuraError>;
