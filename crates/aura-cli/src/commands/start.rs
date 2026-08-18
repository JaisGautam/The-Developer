use aura_core::AuraResult;
use aura_node::AuraDaemon;
use std::net::SocketAddr;

pub async fn execute_start(config_path: Option<String>) -> AuraResult<()> {
    println!("🚀 Starting AURA node...");
    let addr = "0.0.0.0:8080".parse().unwrap();
    let daemon = AuraDaemon::new(addr).await?;
    daemon.run().await?;
    Ok(())
}
