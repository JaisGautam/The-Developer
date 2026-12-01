pub mod dht;
pub mod discovery;
pub mod protocol;
pub mod transport;

pub use transport::QuicTransportManager;
pub use dht::SKademliaRoutingTable;
pub use discovery::Discovery;


#[cfg(test)]
mod tests {
    use super::*;
    use aura_core::AuraError;
    use crate::protocol::WireFrameHeader;

    #[test]
    fn test_routing_table_new() {
        let table = SKademliaRoutingTable::new();
        assert!(table.validate_payload(b"small").is_ok());
    }

    #[test]
    fn test_routing_table_validate_small_payload() {
        let table = SKademliaRoutingTable::new();
        let payload = vec![0u8; 100];
        assert!(table.validate_payload(&payload).is_ok());
    }

    #[test]
    fn test_routing_table_validate_oversized_payload() {
        let table = SKademliaRoutingTable::new();
        let payload = vec![0u8; 2048];
        let result = table.validate_payload(&payload);
        assert!(result.is_err());
        assert!(matches!(result, Err(AuraError::PayloadBoundsExceeded)));
    }

    #[test]
    fn test_routing_table_default() {
        let table = SKademliaRoutingTable::default();
        assert!(table.validate_payload(b"test").is_ok());
    }

    #[test]
    fn test_discovery_new() {
        let discovery = Discovery::new(vec![1, 2, 3, 4]);
        let peers = discovery.find_peers();
        assert!(peers.is_empty());
    }

    #[test]
    fn test_discovery_xor_distance() {
        let discovery = Discovery::new(vec![0u8; 4]);
        let a = [1u8, 2, 3, 4];
        let b = [4u8, 3, 2, 1];
        let dist = discovery.xor_distance(&a, &b);
        assert_eq!(dist, vec![5, 1, 1, 5]);
    }

    #[test]
    fn test_discovery_xor_distance_same() {
        let discovery = Discovery::new(vec![0u8; 4]);
        let a = [7u8, 8, 9, 10];
        let dist = discovery.xor_distance(&a, &a);
        assert_eq!(dist, vec![0, 0, 0, 0]);
    }

    #[test]
    fn test_wire_frame_header_parse_too_short() {
        let buf = [0u8; 10];
        let result = WireFrameHeader::parse(&buf);
        assert!(result.is_err());
        assert!(matches!(result, Err(AuraError::FrameUnderflow)));
    }

    #[test]
    fn test_wire_frame_header_parse_invalid_magic() {
        let mut buf = [0u8; 24];
        buf[0..4].copy_from_slice(&[0x00, 0x00, 0x00, 0x00]);
        let result = WireFrameHeader::parse(&buf);
        assert!(result.is_err());
        assert!(matches!(result, Err(AuraError::InvalidMagicHeader)));
    }

    #[test]
    fn test_wire_frame_header_parse_valid() {
        let mut buf = [0u8; 24];
        buf[0..4].copy_from_slice(&aura_core::AURA_MAGIC_BYTES);
        buf[4] = 1;
        buf[5] = 2;
        buf[6..8].copy_from_slice(&0u16.to_le_bytes());
        buf[8..12].copy_from_slice(&100u32.to_le_bytes());
        let result = WireFrameHeader::parse(&buf);
        assert!(result.is_ok());
        let header = result.unwrap();
        // packed struct ke fields ko local variable mein copy karein
        let magic = header.magic;
        let version = header.version;
        let packet_type = header.packet_type;
        let payload_len = header.payload_len;
        assert_eq!(magic, aura_core::AURA_MAGIC_BYTES);
        assert_eq!(version, 1);
        assert_eq!(packet_type, 2);
        assert_eq!(payload_len, 100);
    }

    #[test]
    fn test_wire_frame_header_parse_oversized_payload() {
        let mut buf = [0u8; 24];
        buf[0..4].copy_from_slice(&aura_core::AURA_MAGIC_BYTES);
        buf[8..12].copy_from_slice(&(aura_core::MAX_PAYLOAD_BOUND_BYTES as u32 + 1).to_le_bytes());
        let result = WireFrameHeader::parse(&buf);
        assert!(result.is_err());
        assert!(matches!(result, Err(AuraError::PayloadBoundsExceeded)));
    }

    #[test]
    fn test_quic_transport_new() {
        let mgr = QuicTransportManager::new();
        assert!(mgr.validate_header(b"small header").is_ok());
    }

    #[test]
    fn test_quic_transport_validate_small_header() {
        let mgr = QuicTransportManager::new();
        let header = vec![0u8; 100];
        assert!(mgr.validate_header(&header).is_ok());
    }

    #[test]
    fn test_quic_transport_validate_oversized_header() {
        let mgr = QuicTransportManager::new();
        let header = vec![0u8; 2048];
        let result = mgr.validate_header(&header);
        assert!(result.is_err());
        assert!(matches!(result, Err(AuraError::PayloadBoundsExceeded)));
    }

    #[test]
    fn test_quic_transport_default() {
        let mgr = QuicTransportManager::default();
        assert!(mgr.validate_header(b"test").is_ok());
    }

    #[test]
    fn test_wire_frame_header_compute_crc() {
        let mut buf = [0u8; 24];
        buf[0..4].copy_from_slice(&aura_core::AURA_MAGIC_BYTES);
        buf[4] = 1;
        buf[5] = 2;
        let header = WireFrameHeader::parse(&buf).unwrap();
        let payload = b"test payload";
        let (h_crc, p_crc) = header.compute_crc(payload);
        let (h_crc2, p_crc2) = header.compute_crc(payload);
        assert_eq!(h_crc, h_crc2);
        assert_eq!(p_crc, p_crc2);
        let (_, p_crc3) = header.compute_crc(b"other payload");
        assert_ne!(p_crc, p_crc3);
    }
}
