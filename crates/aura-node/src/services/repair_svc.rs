//! P2P Network Service.

use aura_network::{QuicTransportManager, SKademliaRoutingTable};
use std::sync::Arc;
use tokio::sync::Mutex;

pub struct NetworkService {
    transport: QuicTransportManager,
    routing_table: Arc<Mutex<SKademliaRoutingTable>>,
}

impl NetworkService {
    pub fn new(transport: QuicTransportManager, routing_table: SKademliaRoutingTable) -> Self {
        Self {
            transport,
            routing_table: Arc::new(Mutex::new(routing_table)),
        }
    }

    pub fn transport(&self) -> &QuicTransportManager {
        &self.transport
    }
}