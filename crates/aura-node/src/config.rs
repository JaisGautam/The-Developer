use aura_core::AuraError;

#[derive(Debug, Clone)]
pub struct NodeConfig {
    pub bind_address: String,
    pub data_dir: String,
    pub max_peers: usize,
}

impl NodeConfig {
    pub fn new() -> Self {
        Self {
            bind_address: "0.0.0.0:8080".to_string(),
            data_dir: "./data".to_string(),
            max_peers: 50,
        }
    }

    pub fn load() -> Result<Self, AuraError> {
        Ok(Self::new())
    }
}

impl Default for NodeConfig {
    fn default() -> Self {
        Self::new()
    }
}
