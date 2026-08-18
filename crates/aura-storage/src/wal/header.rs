use aura_core::WAL_FILE_MAGIC;

#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct RawWALHeader {
    pub file_magic: [u8; 4],
    pub version: u8,
    pub entry_type: u16,
    pub reserved_1: u8,
    pub sequence_id: u64,
    pub hlc_wall_clock_ms: u64,
    pub hlc_logical_counter: u64,
    pub payload_len: u32,
    pub header_crc: u32,
    pub payload_crc: u32,
}

impl RawWALHeader {
    pub fn new(entry_type: u16, sequence_id: u64, wall_ms: u64, logical: u64, payload: &[u8]) -> Self {
        let mut header = Self {
            file_magic: WAL_FILE_MAGIC,
            version: 1,
            entry_type,
            reserved_1: 0,
            sequence_id,
            hlc_wall_clock_ms: wall_ms,
            hlc_logical_counter: logical,
            payload_len: payload.len() as u32,
            header_crc: 0,
            payload_crc: crc32fast::hash(payload),
        };

        header.header_crc = header.compute_header_crc();
        header
    }

    pub fn compute_header_crc(&self) -> u32 {
        // Compute CRC over header bytes excluding header_crc itself (last 8 bytes before pad)
        let ptr = self as *const Self as *const u8;
        // Total size 48 bytes. header_crc is at offset 36 (4+1+2+1+8+8+8+4 = 36)
        let bytes_to_hash = unsafe { std::slice::from_raw_parts(ptr, 36) };
        crc32fast::hash(bytes_to_hash)
    }
}