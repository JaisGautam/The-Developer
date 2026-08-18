use aura_node::AuraDaemon;
use aura_core::AuraResult;

#[tokio::main]
async fn main() -> AuraResult<()> {
    env_logger::init();
    let config_path = std::env::args().nth(1);
    match AuraDaemon::boot(config_path).await {
        Ok(daemon) => daemon.run().await,
        Err(e) => {
            eprintln!("❌ Failed to start AURA node: {}", e);
            Err(e)
        }
    }
}
