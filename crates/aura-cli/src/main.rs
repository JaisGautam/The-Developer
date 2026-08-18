//! Operator CLI Entry Point.

use clap::{Parser, Subcommand};

#[derive(Parser)]
#[command(name = "aura", author, version, about = "AURA Protocol Operator CLI")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    Keygen,
    Start {
        #[arg(short, long, default_value = "config.default.toml")]
        config: String,
    },
    Status,
    CasInspect {
        #[arg(short, long)]
        cid: String,
    },
}

#[tokio::main]
async fn main() {
    env_logger::init();
    let cli = Cli::parse();

    match cli.command {
        Commands::Keygen => commands::execute_keygen(),
        Commands::Start { config } => commands::execute_start(config).await,
        Commands::Status => commands::execute_status(),
        Commands::CasInspect { cid } => commands::execute_cas_inspect(cid),
    }
}