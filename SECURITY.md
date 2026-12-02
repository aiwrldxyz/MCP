# Security

## Reporting a vulnerability

Please **don't open a public issue** for a vulnerability. Report it privately through GitHub's private vulnerability reporting on this repository (Security → Report a vulnerability), or through the contact on [aiwrld.xyz](https://aiwrld.xyz).

Include what you found, how to reproduce it, and what it affects. We'll acknowledge the report, keep you updated while we fix it, and credit you if you'd like.

## What's in scope

- The server's signing path: `sign_and_send`, the spend caps and ledger, the confirmation, the keystore reader.
- Anything that lets a prepared transaction be signed for, or paid by, a wallet it wasn't built for.
- The HTTP transport: authentication, origin and Host checks, session handling.
- Anything that writes secrets to logs, to stdout or to a client.

Bugs in the platform's website, API or contracts belong to those projects; report them through the same private channel and we'll route them.

## How the server keeps you safe

- It is **read-only and prepare-only by default** and holds no key.
- Signing needs an explicit opt-in (`AIWRLD_ALLOW_SIGNING=1`, `--allow-signing` or `config.json`), signs Solana actions only, enforces per-transaction and daily SOL caps, and asks you to confirm every action.
- The keystore passphrase is read from `AIWRLD_KEYSTORE_PASSPHRASE` (then removed from the environment) or a no-echo terminal prompt, never from the protocol.
- Credentials are redacted from every log line.

See [docs/safety.md](docs/safety.md) for the full model.

## Never

Nobody from AIWRLD will ever ask for your recovery phrase, private key or keystore passphrase.
