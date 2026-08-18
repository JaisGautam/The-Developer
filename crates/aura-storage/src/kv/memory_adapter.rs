//! In-memory implementation of KVEngine for testing.

use async_trait::async_trait;
use std::collections::HashMap;
use aura_core::{KVEngine, AuraResult, AuraError};

pub struct MemoryKVAdapter {
    db: HashMap<Vec<u8>, Vec<u8>>,
}

impl MemoryKVAdapter {
    pub fn new() -> Self {
        Self {
            db: HashMap::new(),
        }
    }
}

#[async_trait]
impl KVEngine for MemoryKVAdapter {
    async fn put(&self, cf: &str, key: &[u8], value: &[u8]) -> AuraResult<()> {
        // In memory implementation - ignoring cf for simplicity
        let mut db = self.db.clone();
        db.insert(key.to_vec(), value.to_vec());
        Ok(())
    }

    async fn get(&self, cf: &str, key: &[u8]) -> AuraResult<Option<Vec<u8>>> {
        Ok(self.db.get(key).cloned())
    }

    async fn delete(&self, cf: &str, key: &[u8]) -> AuraResult<()> {
        let mut db = self.db.clone();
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
