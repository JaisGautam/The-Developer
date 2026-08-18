use aura_core::AuraResult;

pub struct RepairScheduler;

impl RepairScheduler {
    pub fn new() -> Self {
        Self
    }
}

impl Default for RepairScheduler {
    fn default() -> Self {
        Self::new()
    }
}
