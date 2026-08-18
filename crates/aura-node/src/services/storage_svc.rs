use aura_core::AuraResult;

pub struct StorageService;

impl StorageService {
    pub fn new() -> Self {
        Self
    }
}

impl Default for StorageService {
    fn default() -> Self {
        Self::new()
    }
}
