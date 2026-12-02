# Changelog

All notable changes to `@aiwrld/mcp` are recorded here. The project follows [Semantic Versioning](https://semver.org).

## 0.1.0

The first release of the AIWRLD MCP server.

### Added

- **stdio and Streamable HTTP transports.** `npx -y @aiwrld/mcp` for agent apps; `aiwrld-mcp --http` for a local or token-protected HTTP endpoint at `/mcp`, with origin and Host checks, idle session cleanup and `GET /healthz`.
- **29 read and prepare tools**, plus `sign_and_send` when signing is on: market reads (`search_coins`, `get_board`, `get_trending`, `get_coin_report`, `get_candles`, `get_trades`, `get_holders`, `get_top_traders`, `get_chart_events`), platform reads (`get_aiwrld_burns`, `get_feed`, `get_fee_board`, `get_platform_status`, `get_platform_stats`, `get_launch_options`, `list_chains`), wallets (`get_wallet_overview`, `get_wallet_analytics`), read-only perps (`get_perps_markets`, `get_perps_candles`), quotes and maths (`quote_trade`, `calc_sniper_fee`, `calc_fee_split`, `calc_curve_quote`) and actions (`prepare_buy`, `prepare_sell`, `prepare_launch`, `get_signing_status`, `get_transaction_status`).
- **Resources**: `aiwrld://coin/{address}`, `aiwrld://docs/{page}` (23 bundled doc summaries), `aiwrld://feed`, `aiwrld://trending` and `aiwrld://chains`. Coins, the Feed and Trending can be subscribed to.
- **7 prompts**: `analyze_coin`, `compare_coins`, `explain_launch_type`, `daily_burn_report`, `review_wallet`, `trending_now`, `plan_launch`.
- **Read-only by default.** Local signing is an explicit opt-in (`AIWRLD_ALLOW_SIGNING=1` or `--allow-signing`), Solana only, inside per-transaction and rolling daily SOL caps kept in a locked ledger, with a confirmation for every action. `AIWRLD_READ_ONLY=1` turns signing off whatever else is set.
- **Shared config directory** `~/.config/aiwrld` (`$XDG_CONFIG_HOME/aiwrld`, `%APPDATA%\aiwrld` on Windows) for `config.json` and the encrypted `keystore.json`.
- **Setup for six agent apps** in `clients/`: Claude Code, Claude Desktop, Cursor, Codex, Windsurf and Gemini CLI.
- Built on the AIWRLD SDK: `@aiwrld/data` and `@aiwrld/launch`.

Staking is coming soon and is not part of this release.
