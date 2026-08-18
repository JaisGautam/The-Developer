use aura_core::AuraResult;

pub fn execute_status() -> AuraResult<()> {
    println!("✅ AURA node is running!");
    Ok(())
}
