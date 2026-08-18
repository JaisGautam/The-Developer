//! Node Boot Sequence Lifecycle & Thread Model Allocations.

use log::info;
use aura_core::{NodeState, AuraResult};
use aura_crypto::IdentityKeyPair;
use aura_storage::{MonotonicJournal, RocksDBAdapter, CasStore};
use aura_network::{QuicTransportManager, SKademliaRoutingTable};
use super::config::NodeConfig;
use super::event_bus::EventBus;
use super::services::{IdentityService, StorageService, NetworkService, RepairScheduler};

pub struct AuraDaemon {
    state: NodeState,
    config: NodeConfig,
    event_bus: EventBus,
    identity_svc: IdentityService,
    storage_svc: StorageService,
    network_svc: NetworkService,
    repair_svc: RepairScheduler,
}

impl AuraDaemon {
    pub async fn boot(config_path: &str) -> AuraResult<Self> {
        info!("🚀 Initializing AURA Protocol Node Boot Sequence...");
        let state = NodeState::Init;

        // 1. Load Config
        let config = NodeConfig::load_from_file(config_path)?;
        info!("✅ Configuration loaded successfully (version {})", config.config_version);

        // 2. Open Identity
        let keypair = IdentityKeyPair::generate();
        let identity_svc = IdentityService::new(keypair);
        info!("✅ Node Identity Initialized: {}", identity_svc.did_entity().did_uri);

        // 3. Open WAL & Storage Engines
        let data_dir = std::path::Path::new(&config.storage.data_directory);
        std::fs::create_dir_all(data_dir).map_err(|_| aura_core::AuraError::DiskSpaceExhausted)?;
        
        let wal_path = data_dir.join("active.wal");
        let journal = MonotonicJournal::open(wal_path)?;
        let db = RocksDBAdapter::open(data_dir.join("metadata"))?;
        let cas = CasStore::new(data_dir.join("cas"));
        let storage_svc = StorageService::new(journal, db, cas);
        info!("✅ Storage Engines & Monotonic WAL Initialized");

        // 4. Initialize Network Transport
        let bind_addr: std::net::SocketAddr = format!("{}:{}", config.network.listen_address, config.network.quic_port)
            .parse()
            .map_err(|_| aura_core::AuraError::PeerUnreachable)?;
        let transport = QuicTransportManager::bind(bind_addr)?;
        let routing_table = SKademliaRoutingTable::new([0u8; 32]);
        let network_svc = NetworkService::new(transport, routing_table);
        info!("✅ QUIC Transport Bound to {}", bind_addr);

        // 5. Initialize Event Bus & Repair Scheduler
        let event_bus = EventBus::new(10000);
        let repair_svc = RepairScheduler::new();
        info!("✅ Dual-Channel Event Bus & Repair Scheduler Spawned");

        info!("🎉 AURA Node Boot Sequence Complete -> State: Ready");
        Ok(Self {
            state: NodeState::Ready,
            config,
            event_bus,
            identity_svc,
            storage_svc,
            network_svc,
            repair_svc,
        })
    }

    pub fn state(&self) -> &NodeState {
        &self.state
    }
}