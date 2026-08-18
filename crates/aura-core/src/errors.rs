// use thiserror::Error;
// #[repr(u32)]
// #[derive(Debug, Error, Clone, Copy, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
// pub enum AuraError {
//     #[error("AURA-1001: Wire frame buffer underflow")] FrameUnderflow = 1001,
//     #[error("AURA-1002: Invalid protocol magic header bytes")] InvalidMagicHeader = 1002,
//     #[error("AURA-1003: Payload size exceeds 4 MiB")] PayloadBoundsExceeded = 1003,
//     #[error("AURA-1004: Header CRC mismatch")] HeaderCrcMismatch = 1004,
//     #[error("AURA-1005: Payload CRC mismatch")] PayloadCrcMismatch = 1005,
//     #[error("AURA-1006: Unsupported protocol version")] UnsupportedProtocolVersion = 1006,
//     #[error("AURA-2001: Invalid signature")] InvalidSignature = 2001,
//     #[error("AURA-2002: Key revoked")] KeyRevoked = 2002,
//     #[error("AURA-2003: Capability unauthorized")] CapabilityUnauthorized = 2003,
//     #[error("AURA-2004: S/Kademlia puzzle failed")] SKademliaPuzzleFailed = 2004,
//     #[error("AURA-3001: Chunk not found")] ChunkNotFound = 3001,
//     #[error("AURA-3002: Disk space exhausted")] DiskSpaceExhausted = 3002,
//     #[error("AURA-3003: Corrupted block checksum")] CorruptedBlockChecksum = 3003,
//     #[error("AURA-3004: CAS read timeout")] StorageReadTimeout = 3004,
//     #[error("AURA-4001: Peer unreachable")] PeerUnreachable = 4001,
//     #[error("AURA-4002: DHT lookup timeout")] DHTLookupTimeout = 4002,
//     #[error("AURA-4003: Routing bucket full")] RoutingBucketFull = 4003,
//     #[error("AURA-5001: Path not found")] PathNotFound = 5001,
//     #[error("AURA-5002: Metadata conflict")] MetadataConflict = 5002,
//     #[error("AURA-7001: WAL magic mismatch")] WALMagicMismatch = 7001,
//     #[error("AURA-7002: WAL fsync failed")] WALFsyncFailed = 7002,
//     #[error("AURA-7003: Memory exhausted")] ResourceMemoryExhausted = 7003,
//     #[error("AURA-7004: Read-only mode")] ReadOnlyMaintenanceMode = 7004,
//     #[error("AURA-7005: Write path gated")] WritePathGated = 7005,
// }
// pub type AuraResult<T> = Result<T, AuraError>;



// File: crates/aura-core/src/errors.rs

//! Unified, crate-wide error taxonomy for AURA.

use std::time::Duration;
use thiserror::Error;

/// The canonical error type returned by fallible AURA operations that span
/// multiple subsystems.
#[derive(Debug, Error)]
pub enum AuraError {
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