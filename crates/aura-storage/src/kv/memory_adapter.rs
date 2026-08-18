//! Production RocksDB Implementation of KVEngine Trait with Column Families.

use async_trait::async_trait;
use rocksdb::{DB, Options, ColumnFamilyDescriptor, WriteBatch};
use std::path::Path;
use aura_core::{KVEngine, AuraResult, AuraError};

pub struct RocksDBAdapter {
    db: DB,
}

impl RocksDBAdapter {
    pub fn open<P: AsRef<Path>>(path: P) -> AuraResult<Self> {
        let mut opts = Options::default();
        opts.create_if_missing(true);
        opts.create_missing_column_families(true);

        let cf_names = vec!["metadata", "cas_index", "routing", "state"];
        let cf_descriptors: Vec<ColumnFamilyDescriptor> = cf_names
            .into_iter()
            .map(|name| ColumnFamilyDescriptor::new(name, Options::default()))
            .collect();

        let db = DB::open_cf_descriptors(&opts, path, cf_descriptors)
            .map_err(|_| AuraError::DiskSpaceExhausted)?;

        Ok(Self { db })
    }
}

#[async_trait]
impl KVEngine for RocksDBAdapter {
    async fn put(&self, cf: &str, key: &[u8], value: &[u8]) -> AuraResult<()> {
        let handle = self.db.cf_handle(cf).ok_or(AuraError::DiskSpaceExhausted)?;
        self.db.put_cf(&handle, key, value).map_err(|_| AuraError::DiskSpaceExhausted)?;
        Ok(())
    }

    async fn get(&self, cf: &str, key: &[u8]) -> AuraResult<Option<Vec<u8>>> {
        let handle = self.db.cf_handle(cf).ok_or(AuraError::DiskSpaceExhausted)?;
        let val = self.db.get_cf(&handle, key).map_err(|_| AuraError::StorageReadTimeout)?;
        Ok(val)
    }

    async fn delete(&self, cf: &str, key: &[u8]) -> AuraResult<()> {
        let handle = self.db.cf_handle(cf).ok_or(AuraError::DiskSpaceExhausted)?;
        self.db.delete_cf(&handle, key).map_err(|_| AuraError::DiskSpaceExhausted)?;
        Ok(())
    }

    async fn flush_durable(&self) -> AuraResult<()> {
        self.db.flush().map_err(|_| AuraError::WALFsyncFailed)?;
        Ok(())
    }
}