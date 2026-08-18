//! Start Local Node Daemon Command.

use aura_node::daemon::AuraDaemon;

pub async fn execute_start(config_path: String) {
    println!("🚀 Starting AURA Node daemon with config: {}", config_path);
    match AuraDaemon::boot(&config_path).await {
        Ok(daemon) => {
            println!("✅ Node started successfully in state: {:?}", daemon.state());
            tokio::signal::ctrl_c().await.unwrap();
            println!("🛑 Shutting down AURA Node...");
        }
        Err(e) => {
            eprintln!("❌ Failed to start node: {:?}", e);
            std::process::exit(1);
        }
    }
}