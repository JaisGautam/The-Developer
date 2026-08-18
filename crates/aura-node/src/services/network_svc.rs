//! Storage Orchestrator Service (WAL + CAS + RocksDB).

use std::sync::Arc;
use aura_storage::{MonotonicJournal, RocksDBAdapter, CasStore};

pub struct StorageService {
    journal: Arc<MonotonicJournal>,
    db: Arc<RocksDBAdapter>,
    cas: Arc<CasStore>,
}

impl StorageService {
    pub fn new(journal: MonotonicJournal, db: RocksDBAdapter, cas: CasStore) -> Self {
        Self {
            journal: Arc::new(journal),
            db: Arc::new(db),
            cas: Arc::new(cas),
        }
    }

    pub fn journal(&self) -> &Arc<MonotonicJournal> {
        &self.journal
    }

    pub fn db(&self) -> &Arc<RocksDBAdapter> {
        &self.db
    }

    pub fn cas(&self) -> &Arc<CasStore> {
        &self.cas
    }
}