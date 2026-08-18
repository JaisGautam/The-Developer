use serde::{Serialize, Deserialize};
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum NodeState {
    Init, WALOpen, Replaying, Hydrated,
    Degraded { failed_services: Vec<String> },
    Ready, ShuttingDown,
}
impl NodeState {
    pub fn is_write_allowed(&self) -> bool {
        matches!(self, NodeState::Ready | NodeState::Degraded { .. })
    }
    pub fn is_degraded(&self) -> bool {
        matches!(self, NodeState::Degraded { .. })
    }
}
