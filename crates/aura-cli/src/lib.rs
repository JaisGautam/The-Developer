pub mod commands;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_keygen_success() {
        let result = commands::execute_keygen();
        assert!(result.is_ok());
    }

    #[test]
    fn test_status_success() {
        let result = commands::execute_status();
        assert!(result.is_ok());
    }

    #[test]
    fn test_cas_inspect_success() {
        let result = commands::execute_cas_inspect("test-cid-123".to_string());
        assert!(result.is_ok());
    }

    #[tokio::test]
    async fn test_start_success() {
        let result = commands::execute_start(None).await;
        assert!(result.is_ok());
    }
}
