//! TOML Configuration Loader & Schema Verifier.

use serde::{Serialize, Deserialize};
use std::path::Path;
use aura_core::{AuraError, AuraResult};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NodeConfig {
    pub config_version: u32,
    pub migration_version: u32,
    pub node: NodeSettings,
    pub network: NetworkSettings,
    pub storage: StorageSettings,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NodeSettings {
    pub node_id: String,
    pub read_only: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NetworkSettings {
    pub listen_address: String,
    pub quic_port: u16,
    pub max_active_peers: usize,
    pub bootstrap_nodes: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StorageSettings {
    pub data_directory: String,
    pub engine: String,
}

impl NodeConfig {
    pub fn load_from_file<P: AsRef<Path>>(path: P) -> AuraResult<Self> {
        let content = std::fs::read_to_string(path)
            .map_err(|_| AuraError::PathNotFound)?;
        let config: Self = toml::from_str(&content)
            .map_err(|_| AuraError::InvalidMagicHeader)?;
        
        if config.config_version != 1 {
            return Err(AuraError::UnsupportedProtocolVersion);
        }

        Ok(config)
    }
}