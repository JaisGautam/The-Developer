# AURA Protocol - Decentralized Storage Network
# Version: v1.0.2 (Frozen & Patched)

## Quick Start
\\\ash
cargo build --release
./target/release/aura-cli keygen
./target/release/aura-cli start --config config.default.toml
\\\

## Architecture
- **WAL**: 48-byte fixed header + HLC + automatic tail truncation
- **CAS**: Rabin CDC (256K/1M/4M) + BLAKE3 Content Addressing
- **Network**: libp2p QUIC + S/Kademlia DHT
- **Security**: Ed25519 + ChaCha20-Poly1305 + Capability Tokens
