/**
 * Short summaries of the platform's docs, bundled so a client can read them as `aiwrld://docs/{page}` without leaving the session.
 * Each page ends with where to read more: the site, or the public contracts documentation.
 *
 * @module
 */

export interface DocPage {
  slug: string;
  title: string;
  /** One line, for listings. */
  description: string;
  /** Markdown. */
  body: string;
}

export const SITE = "https://aiwrld.xyz";
export const CONTRACTS_DOCS = "https://github.com/aiwrldxyz/Contracts";

/** Pages whose detail lives in the contracts documentation rather than on the site. */
const CONTRACT_PAGES = new Set(["venues", "curve-and-graduation", "fees", "launch-types", "anti-sniper", "evm-chains", "addresses"]);

const page = (slug: string, title: string, description: string, body: string): DocPage => ({
  slug,
  title,
  description,
  body: `# ${title}\n\n${body.trim()}\n\nMore: ${CONTRACT_PAGES.has(slug) ? CONTRACTS_DOCS : SITE}\n`,
});

export const DOC_PAGES: DocPage[] = [
  page(
    "index",
    "AIWRLD docs",
    "What the platform is, and a map of every page",
    `
AIWRLD is a multi-chain memecoin launchpad and trading terminal. On **Solana** a coin launches on **Pump.fun**, **Raydium LaunchLab** or **Meteora**; it can also launch on the EVM chains: **Robinhood Chain**, **BNB Chain**, **HyperEVM**, **Base**, **Arc**, **Ethereum**, **Arbitrum One** and **Avalanche C-Chain** as each one opens. \`list_chains\` (or \`aiwrld://chains\`) has every chain's current status.

The coins trending on Solana and the other live chains show next to the coins launched here, on Coins → All and in Trending, and can be traded from their own page: see external-tokens. AIWRLD adds no trading fee of its own on top of a coin's tax.

Every buy and sell of a coin launched here pays the coin's fee. The coin's part of that fee is its **creator fees**, and the coin's **launch type** decides where they go.

Pages: whats-new, getting-started, launching, venues, curve-and-graduation, fees, launch-types, anti-sniper, marketing, multi-chain, evm-chains, trading, external-tokens, token-page, social-vaults, feed, cto, perps, safety, addresses, faq, glossary.

What's on right now: Solana venues on mainnet; EVM contracts on the live EVM chains (**not audited**); multi-chain launches. Built and currently off: fees routing home across chains, wallet payouts to other chains, social vaults. Staking is coming soon.

Coins here are created by anyone, and you can lose everything you put in. Nothing here is financial advice or a promise of any return.
`,
  ),
  page(
    "whats-new",
    "What's new",
    "Recent changes, newest first",
    `
**December 2026**

- **AIWRLD**: the platform's new name and its official coin, **$AIWRLD** on Solana.
- **AIWRLD MCP server**: read coins, wallets, the Feed, burns and perps markets from any MCP client, and prepare trades and launches for your own wallet to sign.
- **Agent OS**: a desktop agent that pairs with the site; see aiwrld.xyz/agents.

**November 2026**

- **Trending coins from everywhere**: coins trending on Solana and the other live chains show on Coins → All and in Trending, next to coins launched here. New, Graduating and Graduated stay ours only.
- **Trade external coins**: Solana coins through Jupiter; coins on other chains with SOL or that chain's coin, through Relay, arriving in your EVM wallet.
- **Chains**: Ethereum, Arbitrum One and Avalanche C-Chain join the EVM chains; \`list_chains\` says which are open.
- **Charts** open on 1 minute candles. Candles form only when someone trades, and the whole history loads from launch.
`,
  ),
  page(
    "getting-started",
    "Getting started",
    "Ways in, where things are, your first coin",
    `
- **Connect a wallet** from the top bar: Phantom, Solflare, Backpack or another Solana wallet, or the browser's wallet on an EVM chain. The platform never sees that wallet's keys; you sign your own transactions and need a little of the chain's coin for network fees.
- **Sign in with a social account** to post in the Feed or claim a social vault.
- The wallet menu shows live network status: green in sync, amber when the indexer lags, red when it's far behind.

Pages: **Feed** (what's happening on every chain), **Launch**, **Coins** (New, Graduating, Graduated; filter by chain), **Perps**, **Wallet** (portfolio, PnL, trades, earnings, CTO, launched coins), the **token page**, **Fees** and **Status**.

First coin: connect, open Launch, fill in name, ticker, logo, description and links, pick venue and pair, pick the tax where the venue has a choice, pick the launch type (locked at launch), add an optional first buy, review and sign.
`,
  ),
  page(
    "launching",
    "Launching a coin",
    "The launch flow step by step, and what it costs",
    `
Steps: connect; coin details; where it launches (Pump.fun, Raydium LaunchLab, Meteora, Robinhood Chain, BNB Chain, HyperEVM, Base, Arc, Ethereum, Arbitrum One or Avalanche C-Chain); the pair; the tax (1.25%, 2.25%, 3.25%, 4.25% or 5.75% on Raydium LaunchLab, Meteora and EVM; Pump.fun sets its own); the launch type; Singular or Multi-chain; an optional first buy of up to 5% of supply; review and sign.

Logo: PNG, JPG, WebP or GIF up to 2 MB, or an image link.

**Costs:** network fees and rent always; the first buy if any; on EVM from a Solana wallet, gas and the bridge's fee; about 0.01 SOL into the escrow for a coin that keeps a pot on a non-SOL pair; about 0.006 SOL for a Meteora config off the default rate. The EVM contracts can charge a launch fee, capped at 0.1 of the native coin; it's 0 on every chain today.

**Locked at launch:** venue and pair, tax tier, launch type, team wallets, and on EVM the max wallet, max buy and any first-buy lock. Nobody can change them afterwards, except who receives creator fees after a CTO, through a public notice. On Solana the launch type is applied by the platform's bot; on chain only Pump.fun's split and the EVM contracts' split are locked.

EVM options: max wallet 0.5% to 5% and max buy 0.1% to 5% of supply for up to 60 minutes; a first-buy lock of up to 90 days.
`,
  ),
  page(
    "venues",
    "Venues",
    "Pump.fun, Raydium LaunchLab, Meteora and the EVM chains compared",
    `
| Venue | Pairs | Tax | Anti-sniper | After graduation |
| --- | --- | --- | --- | --- |
| Pump.fun | SOL, or what Pump lists | Pump's own fee | No | PumpSwap pool |
| Raydium LaunchLab | Raydium's pairs, stocks included | 1.25% to 5.75% | No | Raydium CPMM, LP locked forever |
| Meteora | 20 shared pairs, or a searched token | 1.25% to 5.75% | Yes | DAMM v2, locked forever |
| EVM chains | The native coin (USDC on Arc) | 1.25% to 5.75% | Yes | Same pool, locked from launch |

Robinhood Chain, HyperEVM, Base, Arc, Ethereum and Arbitrum One run on Uniswap v4; BNB Chain on PancakeSwap Infinity. On EVM there's no migration: graduation is a price level.

Meteora's default 1.25% rate uses shared configs; any other rate or pair makes the coin's own config for about 0.006 SOL. Tokenized stocks and tokens with extra Token-2022 extensions can't launch on Meteora yet.

Comparing venues compares percentages only: what a coin earns depends entirely on trading.
`,
  ),
  page(
    "curve-and-graduation",
    "Bonding curve and graduation",
    "Supply, pairs, targets, what happens when a curve fills",
    `
Every coin has a fixed supply of **1,000,000,000**; nobody can mint more. Solana coins have 6 decimals, EVM coins 18.

Sold along the curve: 79.31% on Pump.fun and Raydium LaunchLab, 80% on Meteora; on EVM, 800M from launch price to graduation price and 200M beyond, all in two locked positions from the first block.

A SOL-pair curve on Raydium LaunchLab or Meteora raises **85 SOL** before it graduates; other pairs have targets of about the same value. EVM launches pick a target inside the factory's range (the coin's page and get_launch_options show each chain's defaults).

At graduation the coin moves into its pool: PumpSwap, Raydium CPMM (LP locked forever) or Meteora DAMM v2 (locked forever). On EVM, graduation is a flag set at a price level; it moves no money. Don't treat graduation or volume as proof of demand: a launcher holding the coin's part gets most of the tier back on their own trades, so wash trades are cheap.

The first buy goes in with the launch, capped at 5% of supply, and pays the tier rather than the anti-sniper fee.

Tokenized stocks are not for US persons.
`,
  ),
  page(
    "fees",
    "Fees and tax tiers",
    "Every rate on every venue, and who gets what",
    `
Every trade pays the coin's fee in the pair token. Of it, **70** goes to the coin's launch type (its **creator fees**) and **30** to AIWRLD, after the venue's own cut where it has one. "100% of creator fees" never means 100% of the tax.

What a coin gets of each trade, on the curve:

| Tier | EVM chains | Meteora | Raydium LaunchLab |
| --- | --- | --- | --- |
| 1.25% | 0.875% | 0.70% | 0.50% |
| 2.25% | 1.575% | 1.26% | 0.50% |
| 3.25% | 2.275% | 1.82% | 0.50% |
| 4.25% | 2.975% | 2.38% | 0.50% |
| 5.75% | 4.025% | 3.22% | 0.50% |

- **Pump.fun** sets its own fee. Of Pump's creator fee, 70% goes to the coin's escrow and 30% to AIWRLD, locked on chain.
- **Raydium LaunchLab** caps the creator fee at 0.5%, so higher tiers add only to AIWRLD's share after Raydium's 0.25%.
- **Meteora** keeps 20% of the pool fee; the rest splits 70/30. After graduation the fee goes to the LP.
- **EVM**: the 70/30 split of the tier is written in the contract. Anything above the tier (the anti-sniper fee) goes to AIWRLD.

Creator fees land in the coin's escrow (on EVM, the fee vault) and are acted on by the launch type: paid to wallets, paid to holders in rounds, spent on buy-backs, held for marketing, or added to liquidity. AIWRLD adds no separate fee on top of the tax.
`,
  ),
  page(
    "launch-types",
    "Launch types",
    "The 11 places creator fees can go",
    `
Picked at launch and **locked**. Every type gets 100% of creator fees (the coin's part of the fee, not the whole tax).

| Type | Where creator fees go |
| --- | --- |
| Social | A vault for a named social account, until that person claims. The launcher gets none |
| Creator | The creator's wallet, in the pair token. The default |
| Wallet | An address picked at launch |
| Team | 2 to 10 wallets, by fixed shares |
| Holders | Holders of at least 10,000 tokens, every 10 minutes, in the pair token |
| Diamond Hands | Like Holders, but a wallet that sells or moves tokens out stops earning for good |
| Buy back and burn | Buying the coin and burning it, on each claim |
| Feed a Coin | Buying another coin and burning it, on each claim |
| Auto Liquidity | A wallet of the coin's own, then its pool after graduation |
| Marketing | The coin's marketing ladder. The creator takes none |
| Mix | 2 to 5 of the above, each at least 1%, adding up to 100% |

Holders: wallets above 40,000,000 tokens, pools and the platform's own wallets are left out; tiny amounts carry over. Buy-backs need about 0.006 SOL in the escrow to start and are limited by price impact and size per run. On EVM, Wallet, Diamond Hands, Feed a Coin, Auto Liquidity and Mix use the contract's general Pot type, run by the ops bot, and a direct contract launch can pick Creator, Team, Marketing, Holders or Buy back and burn.

A burn reduces supply; it isn't a promise of any price or value. A person named in a Social launch hasn't agreed to anything.
`,
  ),
  page(
    "anti-sniper",
    "Anti-sniper fee",
    "The first 15 seconds of a Meteora or EVM coin",
    `
Meteora and EVM launches start at **90%** and step down every whole second to the coin's tax over the first **15 seconds**, on buys and sells alike:

\`rate = 90% − (90% − tier) × seconds since launch / 15\`

On a 1.25% coin: 0 s 90%, 3 s 72.25%, 6 s 54.5%, 9 s 36.75%, 12 s 19%, 14 s 7.17%, 15 s 1.25%.

The launcher's first buy, inside the launch, pays the tier instead. On Meteora the surplus splits like the tax; on EVM the coin still gets 70% of its tier and everything above the tier goes to AIWRLD, so self-sniping gains a launcher nothing. On EVM the line is a compiled constant and the block timestamp decides each step. Pump.fun and Raydium LaunchLab have no anti-sniper fee.
`,
  ),
  page(
    "marketing",
    "Marketing ladder",
    "How a Marketing coin spends its pot",
    `
On a Marketing coin, 100% of creator fees go into its **marketing pot**, credited in US dollars when each fee is earned. The pot climbs a ladder of 21 promotions in order. A step is **ready** once the pot covers its price plus a $5 buffer; an admin picks it up (**processing**), buys it and records the real cost with proof (**completed**). Only the first unbought step can be ready.

The ladder runs from a DexScreener profile ($299) and boosts, DEXTools and GeckoTerminal products, ads, KOL posts and a press release, up to a trending bar, a CoinGecko listing ($4,000) and a CoinMarketCap listing ($6,000). Prices are list prices and can change; the coin's page shows the current ones.

Steps are bought by people, not a contract. A step is a purchase, not a guaranteed result; listings can be refused by the sites that run them.
`,
  ),
  page(
    "multi-chain",
    "Multi-chain launches",
    "One payment, one separate coin per chain",
    `
One payment makes one launch on each chain that can take it. **These are separate coins**: each has its own address, supply, price, pool and holders. They aren't bridged and can't be swapped for one another, and the site never adds their numbers together.

Flow: the **home** chain pays; a simulation prices every chain with real bridge quotes (an estimate that expires after 2 minutes); one transfer pays the home hidden wallet; each chain then launches on its own. It isn't atomic: some chains can land while others fail, failed chains retry, and a chain out of tries returns its share less what was spent. Unused money comes back.

Fees across chains: Creator, Team, Wallet, Social, Marketing and Feed a Coin go home through the bridge; Holders, Diamond Hands, Buy back and burn and Auto Liquidity stay on their own chain. Routing home is **built and currently off**, so home-bound fees wait in that chain's pot.

Dev buys are set chain by chain and each stops at 5% of supply. Default per-launch and per-wallet limits apply.
`,
  ),
  page(
    "evm-chains",
    "EVM chains",
    "Hidden wallets, contracts and what to know",
    `
| Chain | Id | Gas and pair | DEX |
| --- | --- | --- | --- |
| Robinhood Chain | 4663 | ETH | Uniswap v4 |
| HyperEVM | 999 | HYPE | Uniswap v4 |
| Base | 8453 | ETH | Uniswap v4 |
| Arc | 5042 | USDC | Uniswap v4 |
| BNB Chain | 56 | BNB | PancakeSwap Infinity |
| Ethereum | 1 | ETH | Uniswap v4 |
| Arbitrum One | 42161 | ETH | Uniswap v4 |
| Avalanche C-Chain | 43114 | AVAX | Uniswap v4 |

**The contracts are unaudited.** On Holders and Pot coins the ops bot's key can pay a pot to any address; the ledger keeps it honest, and it wouldn't stop a stolen key.

On the site, launching and trading on these chains run from a Solana wallet through a **hidden wallet** the platform holds the key of: one per Solana wallet, the same address on every EVM chain, signing only set actions (launch, buy, approve, sell, claim, bridge deposit). Sale proceeds stay there until withdrawn to the Solana wallet that owns it. Default per-request and daily limits apply.

Each launch deploys the token and opens its pool in one transaction; the locker owns the liquidity forever; the hook takes the tax, the sniper fee and the max buy; the fee vault books every fee and pays claims. Creators claim from the fee vault. Arc's gas coin is USDC; scanners may read token clones as proxies (they aren't upgradeable); tax-free side pools can exist.
`,
  ),
  page(
    "trading",
    "Trading",
    "Quotes, routes, slippage",
    `
Trades are built by the API. On Solana you sign them in your wallet; on EVM chains through the site, a hidden wallet signs after your wallet signs for it.

Before graduation a coin trades on its bonding curve (Solana) or its pool (EVM); after, on PumpSwap, Raydium CPMM, Meteora DAMM v2, or the same EVM pool. These are standard programs, so coins trade in other apps too, at the same fees.

A quote shows what you receive, the tax on this trade, the price impact and the **minimum received** your slippage allows: if the price moves further, the trade is refused and nothing is spent. In a coin's first 15 seconds on Meteora or EVM the anti-sniper fee applies to every trade but the launcher's first buy.
`,
  ),
  page(
    "external-tokens",
    "External tokens",
    "Coins trending elsewhere, and how they trade",
    `
AIWRLD also shows coins that didn't launch here: the coins trending right now on Solana and the other live chains. They sit next to the coins launched here on **Coins → All** and in **Trending**, never on New, Graduating or Graduated. Solana comes first; other chains add a few coins each.

Each one carries its launchpad's logo (Pump.fun, Bonk, Four.meme, Clanker, Zora and more), or none. A coin only gets in if it passes metrics chosen to keep out as much nonsense as possible, and drops out when it stops passing. That removes noise; it doesn't make a coin safe.

| Coin on | Pay with | Routed by | Coins arrive in |
| --- | --- | --- | --- |
| Solana | SOL | Jupiter | Your Solana wallet |
| Another chain | SOL, or that chain's coin | Relay | Your EVM wallet |

There is **no trading fee from AIWRLD** on external coins: only the pools' fees, Relay's fee across chains, and network fees, each in the quote. An external coin's page has its chart, figures and trade form, but no Activity or Holders tab.

Nobody here checks the people behind external coins. Nothing here is advice or a promise of any return.
`,
  ),
  page(
    "token-page",
    "The token page",
    "Chart, bubbles, activity, holders and risk",
    `
**Chart**: candles from 1 minute to 1 day (the 1 second interval is gone), price or market cap, USD or the pair token. A candle only forms when someone trades, and the whole history loads from the coin's launch. Bubbles mark the launcher's trades, platform events (burns, graduation, marketing steps, claims), Feed callouts, posts on X about the coin, and your own trades.

**Activity** tags: First buy, Launcher, Creator (after a CTO), Sniper (paid the sniper-window fee).

**Risk card** (pools and the platform's wallets never count as holders):

| Line | Green | Amber | Red |
| --- | --- | --- | --- |
| Top 10 holders' share | up to 30% | up to 50% | above |
| Launcher + creator hold | up to 5% | up to 10% | above |
| Launcher or creator sold | | amber when they did | |
| Snipers still hold | up to 5% | up to 15% | above |

First-block buyers besides the launcher's first buy can mean a bundled launch.

Top traders show bought, sold, unrealized and PnL. Holders, Buy back and Marketing coins show their payouts, burns or ladder. Multi-chain coins have a tab per chain, never summed. The official $AIWRLD page adds its burnt-tokens and dev-wallet-lock panels. A buy-back or burn isn't a promise of any price or value.
`,
  ),
  page(
    "social-vaults",
    "Social vaults",
    "Fees for a named account, and claiming them",
    `
Built and **currently off**. A Social launch names a person by their account on X, Twitch or GitHub; creator fees wait in a vault for them and **the launcher gets none**. A live lookup binds the coin to the account's permanent id, so a rename doesn't break it.

**The person named hasn't agreed to anything** and doesn't endorse the coin unless they say so. To claim, they sign in with that account and sign with a wallet; the first claim binds that wallet. Every coin naming them stacks in one vault. Per-claim and daily limits apply, and fees never go back to the launcher.

AIWRLD holds the keys of every social vault.
`,
  ),
  page(
    "feed",
    "The Feed",
    "Posts, profiles and the Fees tab",
    `
The Feed shows what's happening on every chain: automated platform posts made from on-chain events (launches, graduations, marketing steps, burns, dev buys, claims) and what people post. Its Fees tab shows payouts by launch type.

Posting needs a proven wallet or a verified social account. Posts are up to 500 characters with up to 3 https links and 1 image. Moderators can hide posts and ban profiles. Posts are their authors' views and platform posts are automated; none of it is advice.
`,
  ),
  page(
    "cto",
    "CTO (community takeover)",
    "How holders take over an abandoned coin's creator fees",
    `
If a creator walks away, holders who keep the coin alive can apply to receive its creator fees. The applicant holds the amount the form asks for, posts a verification on X, shows their work for the coin, answers a few questions and signs a message (nothing moves). The team reviews every application by hand.

An approved change is announced on the token page with a **24-hour notice**, during which it can be cancelled. After it, creator fees go to the new wallet. **The backlog stays with the old creator.** On EVM the new creator must also accept, and the admin can cancel.
`,
  ),
  page(
    "perps",
    "Perps",
    "Perpetuals and spot on Hyperliquid, Jupiter and Aster",
    `
The Perps section (aiwrld.xyz/perps) shows markets from three venues side by side. You trade on the venue itself, from your own wallet.

| Venue | Chain | Markets | Trading on the site |
| --- | --- | --- | --- |
| Hyperliquid | HyperCore | Every listed perp, and spot pairs | On, from an EVM wallet |
| Jupiter Perps | Solana | SOL, ETH and BTC | On, from a Solana wallet |
| Aster | BNB Chain | USDT perps, some stocks and commodities | Markets and charts now; trading coming soon |

Positions are held by the venue, not by AIWRLD, which holds no keys for perps. This server reads market data only and places no orders.

Perpetuals use leverage and can lose more than you expect; a position can be liquidated. Perps aren't available in every country. Nothing here is advice or a promise of any return.
`,
  ),
  page(
    "safety",
    "Safety and trust",
    "What the platform can and can't do, and how far it's tested",
    `
A wallet you connect stays yours; the platform never sees its keys.

**Can't:** mint coins; change a coin's tax or launch type after launch; pull the liquidity of a graduated Raydium LaunchLab or Meteora coin or an EVM coin; stop a coin trading on chain (it can only hide a coin from its own lists).

**Can:** control each coin's escrow and act on it by the launch type; apply launch types with its bot (only Pump.fun's split and the EVM split are locked on chain); move a coin's creator fees to a new wallet only through a CTO with public notice; change launch settings for future launches; move funds in a social vault.

**Keys it holds:** hidden wallets, social vaults, Auto Liquidity wallets and every coin's escrow. None for perps.

**EVM roles:** the distributor (ops bot) is the main trust point: a compromised key could pay a Holders or Pot pot to any address and spend a Buyback pot at a bad price, bounded by the pots.

**Audit:** none. The EVM contracts are unaudited, and no independent audit of servers, bots or fee logic is claimed. Every launch type ran on all three Solana venues on devnet; the EVM contracts have unit, fork, differential and invariant tests.

Nobody from AIWRLD will ever ask for your recovery phrase. Support is the form at aiwrld.xyz/status.
`,
  ),
  page(
    "addresses",
    "Addresses",
    "The official coin and the venues' programs",
    `
**$AIWRLD** on Solana: \`EWmfdf4YPREJufPnxydUeYQMLiHW7NwX3EFd2xE5nSrP\`. Any other address claiming to be the official coin isn't.

Solana programs belong to the venues: Pump.fun \`6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P\`, PumpSwap \`pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA\`, Raydium LaunchLab \`LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj\`, Raydium CPMM \`CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C\`, Meteora DBC \`dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN\`, Meteora DAMM v2 \`cpamdpZCGKUy5JxQXB4dcpGPiikHawvSWAd6mEn1sGG\`.

The EVM contracts a coin uses are read from the chain and the coin's page; this server doesn't hard-code them. An address can mean different contracts on different chains: always match the chain.
`,
  ),
  page(
    "faq",
    "FAQ",
    "Short answers",
    `
- **Can a creator mint more or pull liquidity?** No. Supply is fixed, and liquidity is locked at graduation (Raydium LaunchLab, Meteora) or from launch (EVM).
- **Is a multi-chain launch one coin?** No: a separate coin per chain, not bridged.
- **Refunds?** A launch that landed can't be undone or refunded.
- **Does "100% of creator fees" mean 100% of the tax?** No, it's the coin's part of the fee.
- **When do holders get paid?** Every 10 minutes on Holders coins, for wallets with 10,000+ tokens, in the pair token.
- **Why is the Raydium coin share smaller at high tiers?** Raydium caps the creator fee at 0.5%.
- **Does the platform hold perps positions?** No, the venue does.
- **Is staking open?** Not yet: it's coming soon.
- **Does AIWRLD take a trading fee?** No. One will be introduced later, to fund referral rewards and callouts.
- **Can I trade a coin that didn't launch here?** Yes, from its page: Solana coins through Jupiter, coins on other chains through Relay.
- **Are the contracts audited?** No.
- **Did a person named on a coin agree to it?** No.
- **Is any of this advice?** No. Coins are created by anyone, and you can lose everything you put in.
`,
  ),
  page(
    "glossary",
    "Glossary",
    "The words used across the platform",
    `
- **Anti-sniper fee**: 90% at launch falling to the tax over 15 s, on Meteora and EVM.
- **Bonding curve**: the pricing a coin trades on before it graduates.
- **Creator fees**: the coin's part of the fee; the launch type decides where it goes.
- **CTO**: community takeover of a coin's creator fees, after public notice.
- **Distributor**: the ops bot's role in the EVM contracts.
- **Escrow**: the coin's own account creator fees land in (on EVM, the fee vault).
- **Graduation**: the curve sells out and the coin moves to a pool (on EVM, a price level).
- **Hidden wallet**: an EVM wallet the platform holds for a Solana wallet.
- **Launch type**: where creator fees go, locked at launch.
- **Mix**: 2 to 5 launch types in fixed shares.
- **Pair**: what a coin trades against.
- **Pot**: money a coin keeps to spend on its launch type.
- **Tax tier**: the fee every trade pays, 1.25% to 5.75%.
- **Venue**: where a coin launches.
`,
  ),
];

export const DOC_SLUGS = DOC_PAGES.map((p) => p.slug);
export const docPage = (slug: string) => DOC_PAGES.find((p) => p.slug === slug) ?? null;
