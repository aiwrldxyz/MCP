# Safety model

**By default the server holds no key and can't move money.** It reads public data and builds transactions. You sign them, in your own wallet, if you choose to.

## Prepare-only (the default)

- Solana transactions are built by the platform's API, the way the site builds them (a launch has to be built there: the new coin's escrow and mint are signed for server-side). Every one is decoded and **checked to be paid by the wallet it was built for** before it's returned; anything else is refused.
- EVM transactions are built here, directly against the chain's contracts as the SDK describes them, with the quote read from the chain at that moment, slippage applied, a deadline, and any ERC-20 approval listed first.
- Trades inside a coin's anti-sniper window (up to 90% in its first seconds on Meteora and EVM) are refused above `maxFeeBps`, 10% by default.
- Every result says plainly that nothing has been sent, and carries a disclaimer: the decision is yours.

## Local signing (explicit opt-in)

Turn it on with **one** of:

- `AIWRLD_ALLOW_SIGNING=1` in the app's MCP config,
- `--allow-signing` on the command line,
- `"mcp": { "allowSigning": true }` in `config.json`.

`AIWRLD_READ_ONLY=1` or `--read-only` beats all three. The configs in `clients/` set `AIWRLD_READ_ONLY=1`, so turning signing on there means removing it and adding `AIWRLD_ALLOW_SIGNING=1`: two deliberate edits.

With signing on, the server reads the shared keystore, unlocks one Solana wallet and offers one extra tool, `sign_and_send`. Before anything is signed:

1. The prepared action must exist, be unexpired (about 75 seconds) and unused, and have been prepared **for the signing wallet**. Each can be used once.
2. Every transaction in it must be **paid by that wallet**.
3. A trade's quoted fee must be within the `maxFeeBps` you accepted.
4. Its SOL spend must be within `mcp.maxSolPerTx`, and within `mcp.maxSolPerDay` over a rolling 24 hours. Spends are reserved in `mcp-spend.json` before signing and settled after, under a lock file, so two servers sharing the folder can't both spend the same allowance. A spend whose fate is unknown keeps counting. Defaults: 0.25 SOL per transaction and 1 SOL per day.
5. **You confirm the action in the client** through an MCP elicitation form that shows the wallet and a plain summary. With `AIWRLD_REQUIRE_CONFIRMATION=1` (or `--require-elicitation`) a client that can't show the form is refused outright; otherwise the client's own tool approval is relied on, and `sign_and_send` is annotated as destructive so apps ask before running it.

Spends count the SOL an action spends by intent (the buy amount, a first buy), not network fees and rent. A sell spends no SOL but still goes through every other check.

### The passphrase

- It comes from `AIWRLD_KEYSTORE_PASSPHRASE` or a no-echo prompt on the controlling terminal, never from the protocol or the client. The variable is removed from the environment once read.
- Without a passphrase, signing stays off and everything else works.
- A wrong passphrase stops the server rather than running in a mode you didn't ask for. A decrypted key that doesn't match the wallet's address is refused.
- Putting the passphrase in an app's config file puts it on disk. The safer route is the HTTP transport: start `aiwrld-mcp --http --allow-signing` in a terminal, type the passphrase at the prompt, and point the app at `http://127.0.0.1:8765/mcp`. Each `clients/` folder shows how.

### Limits that always apply

- Only Solana actions are signed, since the caps are in SOL. EVM transactions are always returned unsigned.
- Signing is refused while the HTTP server is bound beyond loopback, and when `config.json` has problems.
- Staking is coming soon and isn't part of this server.

## Transport and logging

- stdio: logs go to stderr only, never stdout, and to the client as MCP log notifications at the level it asks for. Anything a dependency prints to the console goes to stderr too. Credentials are redacted from every log line.
- Tool errors come back as results with `isError: true`, a readable line and the error as JSON (also in `_meta["io.github.aiwrldxyz/error"]`), never as structured content a client would check against the tool's output schema.
- HTTP: see [http.md](http.md).
- Reads use the SDK's retries with backoff (honouring `Retry-After`), a per-request timeout, cancellation from the client, and a short response cache.
