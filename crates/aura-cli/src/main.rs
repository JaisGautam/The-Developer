use clap::{Parser, Subcommand};
use aura_core::AuraResult;

mod commands;

#[derive(Parser)]
#[command(name = "aura-cli")]
#[command(about = "AURA CLI Tool", long_about = None)]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Generate a new keypair
    Keygen,
    /// Start the AURA node
    Start {
        #[arg(short, long)]
        config: Option<String>,
    },
    /// Check node status
    Status,
    /// Inspect a CAS object
    CasInspect {
        cid: String,
    },
}

#[tokio::main]
async fn main() -> AuraResult<()> {
    env_logger::init();
    let cli = Cli::parse();

    match cli.command {
        Commands::Keygen => commands::execute_keygen(),
        Commands::Start { config } => commands::execute_start(config).await,
        Commands::Status => commands::execute_status(),
        Commands::CasInspect { cid } => commands::execute_cas_inspect(cid),
    }
}
