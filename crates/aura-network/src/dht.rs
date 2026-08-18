//! Inbound Wire Frame 24-Byte Header Parser & Checksums.

use aura_core::{AuraError, AuraResult, AURA_MAGIC_BYTES, WIRE_HEADER_SIZE_BYTES};

#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct WireFrameHeader {
    pub magic: [u8; 4],
    pub version: u8,
    pub packet_type: u8,
    pub flags: u16,
    pub payload_len: u32,
    pub header_crc: u32,
    pub payload_crc: u32,
    pub reserved: u32,
}

impl WireFrameHeader {
    pub fn parse(buf: &[u8]) -> AuraResult<Self> {
        if buf.len() < WIRE_HEADER_SIZE_BYTES {
            return Err(AuraError::FrameUnderflow);
        }

        let header: Self = unsafe { std::ptr::read(buf.as_ptr() as *const Self) };

        if header.magic != AURA_MAGIC_BYTES {
            return Err(AuraError::InvalidMagicHeader);
        }

        if header.payload_len > aura_core::MAX_PAYLOAD_BOUND_BYTES as u32 {
            return Err(AuraError::PayloadBoundsExceeded);
        }

        Ok(header)
    }

    pub fn compute_crc(&self, payload: &[u8]) -> (u32, u32) {
        let header_bytes = unsafe {
            std::slice::from_raw_parts(self as *const Self as *const u8, 12)
        };
        let h_crc = crc32fast::hash(header_bytes);
        let p_crc = crc32fast::hash(payload);
        (h_crc, p_crc)
    }
}