use aura_core::AuraResult;

pub struct NetworkService;

impl NetworkService {
    pub fn new() -> Self {
        Self
    }
}

impl Default for NetworkService {
    fn default() -> Self {
        Self::new()
    }
}
