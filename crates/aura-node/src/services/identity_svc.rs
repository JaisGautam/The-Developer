use aura_core::AuraResult;

pub struct IdentityService;

impl IdentityService {
    pub fn new() -> Self {
        Self
    }
}

impl Default for IdentityService {
    fn default() -> Self {
        Self::new()
    }
}
