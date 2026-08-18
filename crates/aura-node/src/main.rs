//! Daemon Entry Point.

use aura_node::daemon::AuraDaemon;
use log::error;

#[tokio::main]
async fn main() {
    env_logger::init();

    let config_path = "config.default.toml";
    match AuraDaemon::boot(config_path).await {
        Ok(daemon) => {
            log::info!("AURA Node running in state: {:?}", daemon.state());
            tokio::signal::ctrl_c().await.unwrap();
            log::info!("🛑 Shutdown signal received. Gracefully exiting...");
        }
        Err(e) => {
            error!("❌ Failed to boot AURA Node daemon: {:?}", e);
            std::process::exit(1);
        }
    }
}