/**
 * The one place this server imports the AIWRLD SDK. Everything else imports from here, so a change in the SDK's layout touches
 * this file only.
 *
 * - `@aiwrld/data`: API reads, the HTTP core and its errors, the live stream, perps market data, chain registry and formatting.
 * - `@aiwrld/launch`: Solana and EVM launches and trades, fee and curve maths, and the encrypted keystore.
 *
 * @module
 */
export * from "@aiwrld/data/api";
export * from "@aiwrld/data/live";
export * from "@aiwrld/data/perps";
export * from "@aiwrld/data/utils";
export * from "@aiwrld/launch/solana";
export * from "@aiwrld/launch/evm";
export * from "@aiwrld/launch/math";
export * from "@aiwrld/launch/keystore";
// both name the anti-sniper line; the maths module is the source
export { SNIPER_START_BPS, SNIPER_WINDOW_SEC } from "@aiwrld/launch/math";
