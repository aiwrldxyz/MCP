# Configuration

The server works with no configuration at all: it reads the public API at `https://aiwrld.xyz/api` and prepares transactions for wallets you name. Everything below is optional.

## Flags and environment variables

Flags win over environment variables, which win over `config.json`.

| Flag | Environment | Default |
| --- | --- | --- |
| `--http` | | stdio |
| `--port <n>` | | 8765 |
| `--host <addr>` | | 127.0.0.1 |
| `--auth-token <token>` | `AIWRLD_MCP_TOKEN` | none |
| `--allow-origin <origin>` (repeatable) | | loopback origins only |
| `--allowed-host <host>` (repeatable) | | any, when bound beyond loopback |
| `--api-url <url>` | `AIWRLD_API_URL` | config.json's `apiUrl`, else `https://aiwrld.xyz/api` |
| `--config-dir <dir>` | `AIWRLD_CONFIG_DIR` | see below |
| `--rpc <chain=url>` (repeatable) | `AIWRLD_RPC_<CHAIN>`, such as `AIWRLD_RPC_BASE` | each chain's public RPC |
| `--timeout <ms>` | | 15000 |
| `--cache-ttl <ms>` | | 5000 |
| `--allow-signing` | `AIWRLD_ALLOW_SIGNING=1` | off |
| `--read-only` | `AIWRLD_READ_ONLY=1` | off (but the shipped client configs set it) |
| `--wallet <name>` | `AIWRLD_WALLET` | config.json's `wallet`, else the keystore's first Solana wallet |
| | `AIWRLD_KEYSTORE_PASSPHRASE` | a no-echo prompt on the terminal |
| `--require-elicitation` | `AIWRLD_REQUIRE_CONFIRMATION=1` | off |
| `--log-level <level>` | `AIWRLD_MCP_LOG_LEVEL` | info |
| `--log-json` | | off |

An environment flag is on when it reads `1`, `true`, `yes` or `on`.

## The config directory

| Platform | Directory |
| --- | --- |
| macOS, Linux | `$XDG_CONFIG_HOME/aiwrld` (when it's an absolute path), else `~/.config/aiwrld` |
| Windows | `%APPDATA%\aiwrld` |

`AIWRLD_CONFIG_DIR` or `--config-dir` points somewhere else.

### config.json

Every field is optional. A file with problems is ignored (the defaults apply) and signing stays off.

```json
{
  "apiUrl": "https://aiwrld.xyz/api",
  "defaultChain": "solana",
  "slippageBps": 300,
  "wallet": "main",
  "mcp": { "allowSigning": false, "maxSolPerTx": 0.25, "maxSolPerDay": 1 }
}
```

| Field | What it does |
| --- | --- |
| `apiUrl` | The API base URL |
| `apiKey` | Sent as `x-api-key`, if you have one. Not needed |
| `defaultChain` | The chain `prepare_launch` uses when none is given |
| `slippageBps` | Default slippage for prepared trades, 10 to 5,000 |
| `wallet` | The default keystore wallet's name |
| `mcp.allowSigning` | Turns local signing on, like `AIWRLD_ALLOW_SIGNING=1` |
| `mcp.maxSolPerTx` | The most SOL one signed action may spend. Default 0.25 |
| `mcp.maxSolPerDay` | The most SOL signed actions may spend in a rolling 24 hours. Default 1 |

### keystore.json

Encrypted wallets, read here and never written. Its public addresses are the default wallets for `prepare_*` and the wallet tools, so you don't have to paste them.

```json
{ "version": 1, "wallets": [{ "name": "main", "kind": "solana", "address": "…",
  "crypto": { "kdf": "scrypt", "kdfparams": { "n": 131072, "r": 8, "p": 1, "salt": "<hex>" },
              "cipher": "aes-256-gcm", "iv": "<hex>", "tag": "<hex>", "ciphertext": "<hex>" } }] }
```

The format and the code that reads it come from `@aiwrld/launch`, so every AIWRLD tool reads the same file the same way. Keep it at mode 0600. An entry sealed with a scrypt cost below 2^14 is refused.

### mcp-spend.json

The spend ledger behind the daily cap, written only while signing is on (mode 0600). A damaged ledger stops signing until it's fixed or removed, so a broken file can never reset the cap to zero.
