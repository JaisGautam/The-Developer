pub mod kv;
pub mod wal;
pub mod cas;
pub mod gc;

pub use kv::{RocksDBAdapter, MemoryKVAdapter};
pub use wal::journal::MonotonicJournal;
pub use cas::store::CasStore;

#[cfg(test)]
mod tests {
    use super::*;
    use aura_core::KVEngine;
    use crate::cas::RabinChunker;
    use crate::wal::segment::WalSegmentManager;
    use crate::wal::header::RawWALHeader;
    use crate::gc::OrphanGarbageCollector;

    #[test]
    fn test_chunker_new() {
        let chunker = RabinChunker::new();
        assert!(chunker.chunk_stream(b"").is_empty());
    }

    #[test]
    fn test_chunker_small_input() {
        let chunker = RabinChunker::new();
        let data = vec![0u8; 1000];
        let chunks = chunker.chunk_stream(&data);
        assert_eq!(chunks.len(), 1);
    }

    #[test]
    fn test_cas_store_write_read() {
        let temp_dir = std::env::temp_dir().join(format!("aura_cas_test_{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&temp_dir);
        let store = CasStore::new(&temp_dir);
        let cid = [7u8; 32];
        let payload = b"hello cas store";
        store.store_chunk(&cid, payload).expect("store failed");
        assert_eq!(store.read_chunk(&cid).expect("read failed"), payload);
        let _ = std::fs::remove_dir_all(&temp_dir);
    }

    #[test]
    fn test_cas_store_read_missing() {
        let temp_dir = std::env::temp_dir().join(format!("aura_cas_missing_{}", std::process::id()));
        let store = CasStore::new(&temp_dir);
        let cid = [99u8; 32];
        assert!(store.read_chunk(&cid).is_err());
    }

    #[test]
    fn test_wal_segment_paths() {
        let mgr = WalSegmentManager::new("/tmp/aura_wal_test");
        assert!(mgr.get_segment_path(42).to_string_lossy().contains("wal."));
        assert!(mgr.get_active_wal_path().to_string_lossy().ends_with("active.wal"));
    }

    #[test]
    fn test_raw_wal_header_new() {
        let payload = b"test payload";
        let header = RawWALHeader::new(1, 100, 1700000000000, 0, payload);
        let magic = header.file_magic;
        let p_crc = header.payload_crc;
        assert_eq!(magic, aura_core::WAL_FILE_MAGIC);
        assert_eq!(p_crc, crc32fast::hash(payload));
    }

    #[tokio::test]
    async fn test_memory_kv_put_get() {
        let adapter = MemoryKVAdapter::new();
        adapter.put("cf1", b"key1", b"value1").await.unwrap();
        assert_eq!(adapter.get("cf1", b"key1").await.unwrap(), Some(b"value1".to_vec()));
    }

    #[tokio::test]
    async fn test_memory_kv_get_missing() {
        let adapter = MemoryKVAdapter::new();
        assert_eq!(adapter.get("cf1", b"nonexistent").await.unwrap(), None);
    }

    #[tokio::test]
    async fn test_memory_kv_delete() {
        let adapter = MemoryKVAdapter::new();
        adapter.put("cf1", b"key1", b"value1").await.unwrap();
        adapter.delete("cf1", b"key1").await.unwrap();
        assert_eq!(adapter.get("cf1", b"key1").await.unwrap(), None);
    }

    #[test]
    fn test_gc_new() {
        let gc = OrphanGarbageCollector::new(std::path::PathBuf::from("/tmp/aura_gc_test"));
        assert_eq!(gc.sweep_orphans(), 0);
    }
}
