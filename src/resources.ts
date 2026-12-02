/**
 * Resources: `aiwrld://coin/{address}` (the coin report), `aiwrld://docs/{page}` (bundled doc summaries),
 * `aiwrld://feed` and `aiwrld://trending` (live lists) and `aiwrld://chains`. Coins, the Feed and Trending
 * can be subscribed to; see `subscriptions.ts`.
 *
 * @module
 */
import { listChains } from "./sdk.js";
import { ResourceTemplate, type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ErrorCode, McpError, SubscribeRequestSchema, UnsubscribeRequestSchema } from "@modelcontextprotocol/sdk/types.js";

import type { AiwrldContext } from "./context.js";
import { DOC_PAGES, DOC_SLUGS, docPage } from "./docs/pages.js";
import { NotFoundError, toMcpError } from "./errors.js";
import { jsonSafe } from "./format.js";
import { logScope } from "./logger.js";
import { Subscriptions, parseAiwrldUri } from "./subscriptions.js";
import { coinReport, resolveCoin } from "./tools/coins.js";
import { trendingRow } from "./tools/market.js";
import { feedItem } from "./tools/platform.js";

const json = (uri: string, value: unknown) => ({ contents: [{ uri, mimeType: "application/json", text: JSON.stringify(jsonSafe(value), null, 1) }] });
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? (v[0] ?? "") : (v ?? ""));

export function registerResources(server: McpServer, ctx: AiwrldContext): Subscriptions {
  server.registerResource(
    "coin",
    new ResourceTemplate("aiwrld://coin/{address}", {
      list: undefined,
      complete: {
        address: async (value) => {
          if (value.length < 2) return [];
          const hits = await ctx.client.market.search(value, { limit: 8 }).catch(() => []);
          return hits.map((h) => h.address);
        },
      },
    }),
    {
      title: "Coin",
      description: "A coin's full report on any chain: market, graduation, launch, launch type, fee routing and risk. Subscribe for live updates.",
      mimeType: "application/json",
    },
    async (uri, vars) => {
      try {
        const coin = await resolveCoin(ctx, decodeURIComponent(one(vars.address)));
        return json(uri.href, await coinReport(ctx, coin));
      } catch (error) {
        throw toMcpError(error);
      }
    },
  );

  server.registerResource(
    "docs",
    new ResourceTemplate("aiwrld://docs/{page}", {
      list: async () => ({
        resources: DOC_PAGES.map((p) => ({ uri: `aiwrld://docs/${p.slug}`, name: p.slug, title: p.title, description: p.description, mimeType: "text/markdown" })),
      }),
      complete: { page: (value) => DOC_SLUGS.filter((s) => s.startsWith(value)) },
    }),
    { title: "Platform docs", description: "Short summaries of the AIWRLD docs, one page per topic.", mimeType: "text/markdown" },
    async (uri, vars) => {
      const p = docPage(one(vars.page));
      if (!p) throw toMcpError(new NotFoundError(`No docs page "${one(vars.page)}". Pages: ${DOC_SLUGS.join(", ")}.`));
      return { contents: [{ uri: uri.href, mimeType: "text/markdown", text: p.body }] };
    },
  );

  server.registerResource(
    "chains",
    "aiwrld://chains",
    { title: "Chains", description: "Every chain the platform runs on or has announced.", mimeType: "application/json" },
    async (uri) => json(uri.href, { chains: listChains() }),
  );

  server.registerResource(
    "feed",
    "aiwrld://feed",
    {
      title: "The Feed, live",
      description: "The newest 20 Feed items: launches, graduations, burns, dev buys, claims and posts across every chain. Subscribe to hear when something new lands.",
      mimeType: "application/json",
    },
    async (uri) => {
      try {
        const page = await ctx.client.feed.list({ filter: "all", limit: 20 });
        return json(uri.href, { items: page.items.map(feedItem), next: page.next });
      } catch (error) {
        throw toMcpError(error);
      }
    },
  );

  server.registerResource(
    "trending",
    "aiwrld://trending",
    {
      title: "Trending, live",
      description: "What's trending across chains right now: coins launched here and external coins trending on their own chains. Subscribe to hear when the top 20 change.",
      mimeType: "application/json",
    },
    async (uri) => {
      try {
        const t = await ctx.client.market.trending({});
        return json(uri.href, { coins: t.coins.slice(0, 50).map((c, i) => trendingRow(ctx, c, i)), externalIncluded: t.outside });
      } catch (error) {
        throw toMcpError(error);
      }
    },
  );

  const subs = new Subscriptions(ctx, (uri) => server.server.sendResourceUpdated({ uri }));
  server.server.registerCapabilities({ resources: { subscribe: true, listChanged: true } });
  server.server.setRequestHandler(SubscribeRequestSchema, async (req) => {
    const uri = req.params.uri;
    if (!parseAiwrldUri(uri)) throw new McpError(ErrorCode.InvalidParams, `Unknown resource ${uri}.`);
    try {
      // the watcher's own log lines belong to this session
      await logScope.run(server, () => subs.subscribe(uri));
    } catch (error) {
      throw toMcpError(error);
    }
    return {};
  });
  server.server.setRequestHandler(UnsubscribeRequestSchema, async (req) => {
    subs.unsubscribe(req.params.uri);
    return {};
  });
  return subs;
}
