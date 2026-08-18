//! Seed Node Bootstrapping & Discovery Pipeline.

use aura_core::AuraResult;

pub struct BootstrapManager {
    seed_nodes: Vec<String>,
}

impl BootstrapManager {
    pub fn new(seed_nodes: Vec<String>) -> Self {
        Self { seed_nodes }
    }

    pub async fn connect_seeds(&self) -> AuraResult<usize> {
        let mut connected = 0;
        for seed in &self.seed_nodes {
            log::info!("Connecting to bootstrap seed node: {}", seed);
            connected += 1;
        }
        Ok(connected)
    }
}