use crate::event_bus::EventBus;
use crate::services::{IdentityService, NetworkService, RepairScheduler, StorageService};
use aura_core::AuraResult;
use aura_network::{Discovery, QuicTransportManager, SKademliaRoutingTable};
use aura_storage::{kv::RocksDBAdapter, CasStore, MonotonicJournal};
use std::net::SocketAddr;

pub struct Daemon {
    event_bus: EventBus,
    identity_service: IdentityService,
    network_service: NetworkService,
    storage_service: StorageService,
    repair_scheduler: RepairScheduler,
}

impl Daemon {
    pub async fn new(bind_addr: SocketAddr) -> AuraResult<Self> {
        let event_bus = EventBus::new();
        let transport = QuicTransportManager::new();
        let routing_table = SKademliaRoutingTable::new();
        let discovery = Discovery::new(vec![0u8; 32]);

        Ok(Self {
            event_bus,
            identity_service: IdentityService::new(),
            network_service: NetworkService::new(),
            storage_service: StorageService::new(),
            repair_scheduler: RepairScheduler::new(),
        })
    }

    pub async fn run(&self) -> AuraResult<()> {
        Ok(())
    }
}

pub struct AuraDaemon {
    inner: Daemon,
}

impl AuraDaemon {
    pub async fn new(bind_addr: std::net::SocketAddr) -> AuraResult<Self> {
        let inner = Daemon::new(bind_addr).await?;
        Ok(Self { inner })
    }

    pub async fn run(&self) -> AuraResult<()> {
        self.inner.run().await
    }
}

impl AuraDaemon {
    pub async fn boot(config_path: Option<String>) -> AuraResult<Self> {
        let addr = "0.0.0.0:8080".parse().map_err(|_| aura_core::AuraError::InvalidInput("Invalid address".to_string()))?;
        Self::new(addr).await
    }
}
