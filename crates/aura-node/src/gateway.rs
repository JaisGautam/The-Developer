use aura_core::AuraResult;

pub struct Gateway;

impl Gateway {
    pub fn new() -> Self {
        Self
    }

    pub async fn start(&self) -> AuraResult<()> {
        Ok(())
    }
}

impl Default for Gateway {
    fn default() -> Self {
        Self::new()
    }
}
