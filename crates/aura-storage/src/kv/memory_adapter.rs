//! In-memory implementation of KVEngine for testing.

use async_trait::async_trait;
use std::collections::HashMap;
use std::sync::RwLock;
use aura_core::{KVEngine, AuraResult};

pub struct MemoryKVAdapter {
    db: RwLock<HashMap<Vec<u8>, Vec<u8>>>,
}

impl MemoryKVAdapter {
    pub fn new() -> Self {
        Self {
            db: RwLock::new(HashMap::new()),
        }
    }
}

#[async_trait]
impl KVEngine for MemoryKVAdapter {
    async fn put(&self, _cf: &str, key: &[u8], value: &[u8]) -> AuraResult<()> {
        let mut db = self.db.write().unwrap();
        db.insert(key.to_vec(), value.to_vec());
        Ok(())
    }

    async fn get(&self, _cf: &str, key: &[u8]) -> AuraResult<Option<Vec<u8>>> {
        let db = self.db.read().unwrap();
        Ok(db.get(key).cloned())
    }

    async fn delete(&self, _cf: &str, key: &[u8]) -> AuraResult<()> {
        let mut db = self.db.write().unwrap();
        db.remove(key);
        Ok(())
    }

    async fn flush_durable(&self) -> AuraResult<()> {
        Ok(())
    }
}

impl Default for MemoryKVAdapter {
    fn default() -> Self {
        Self::new()
    }
}
