pub mod config;
pub mod daemon;
pub mod event_bus;
pub mod gateway;
pub mod services;

pub use daemon::AuraDaemon;
pub use config::NodeConfig;
pub use event_bus::EventBus;

#[cfg(test)]
mod tests {
    use super::*;
    use std::net::SocketAddr;

    #[test]
    fn test_node_config_new() {
        let config = NodeConfig::new();
        assert_eq!(config.bind_address, "0.0.0.0:8080");
        assert_eq!(config.data_dir, "./data");
        assert_eq!(config.max_peers, 50);
    }

    #[test]
    fn test_node_config_default() {
        let config = NodeConfig::default();
        assert_eq!(config.bind_address, "0.0.0.0:8080");
    }

    #[test]
    fn test_node_config_load() {
        let config = NodeConfig::load().expect("load failed");
        assert_eq!(config.max_peers, 50);
    }

    #[tokio::test]
    async fn test_event_bus_new() {
        let bus = EventBus::new();
        assert!(bus.publish("test".to_string()).await.is_ok());
    }

    #[tokio::test]
    async fn test_event_bus_publish_subscribe() {
        let bus = EventBus::new();
        let mut rx = bus.subscribe();
        bus.publish("hello".to_string()).await.unwrap();
        let received = rx.recv().await.unwrap();
        assert_eq!(received, "hello");
    }

    #[tokio::test]
    async fn test_gateway_new() {
        let gw = crate::gateway::Gateway::new();
        assert!(gw.start().await.is_ok());
    }

    #[test]
    fn test_services_new() {
        let _ = services::IdentityService::new();
        let _ = services::NetworkService::new();
        let _ = services::StorageService::new();
        let _ = services::RepairScheduler::new();
    }

    #[tokio::test]
    async fn test_daemon_new() {
        let addr: SocketAddr = "127.0.0.1:8080".parse().unwrap();
        let result = daemon::Daemon::new(addr).await;
        assert!(result.is_ok());
    }

    #[tokio::test]
    async fn test_aura_daemon_boot() {
        let result = AuraDaemon::boot(None).await;
        assert!(result.is_ok());
    }
}
