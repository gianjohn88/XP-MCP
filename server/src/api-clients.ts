/**
 * XPTech API Clients - Production Grade
 * 
 * Direct HTTP clients for all 40 agents.
 * Each agent has proper error handling, timeouts, and retries.
 */

// ============ UTILITIES ============

async function fetchWithRetry(
  url: string, 
  options: RequestInit = {}, 
  retries = 2,
  timeout = 15000
): Promise<any> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  let lastError: Error | null = null;
  
  try {
    for (let i = 0; i <= retries; i++) {
      try {
        const response = await fetch(url, {
          ...options,
          signal: controller.signal,
        });
        
        const text = await response.text();
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${text.slice(0, 200)}`);
        }
        
        try {
          return JSON.parse(text);
        } catch {
          return { raw: text };
        }
      } catch (err: any) {
        lastError = err;
        if (err.name === 'AbortError') throw new Error('Request timeout');
        if (i < retries) await new Promise(r => setTimeout(r, 500 * (i + 1)));
      }
    }
    throw lastError;
  } finally {
    clearTimeout(timeoutId);
  }
}

function buildParams(args: Record<string, any>, mapping?: Record<string, string>): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(args)) {
    if (value !== undefined && value !== null && value !== '') {
      const paramName = mapping?.[key] || key;
      params.set(paramName, String(value));
    }
  }
  return params;
}

// ============ POLYMARKET ============

const POLYMARKET_GAMMA = 'https://gamma-api.polymarket.com';
const POLYMARKET_CLOB = 'https://clob.polymarket.com';

export const polymarket = {
  async get_markets(args: any) {
    const params = buildParams(args, { query: 'q' });
    if (!params.has('limit')) params.set('limit', '100');
    return fetchWithRetry(`${POLYMARKET_GAMMA}/markets?${params}`);
  },
  async get_market(args: any) {
    if (!args.market_id) throw new Error('market_id required');
    return fetchWithRetry(`${POLYMARKET_GAMMA}/markets/${args.market_id}`);
  },
  async search_markets(args: any) {
    if (!args.query) throw new Error('query required');
    return fetchWithRetry(`${POLYMARKET_GAMMA}/markets?q=${encodeURIComponent(args.query)}&limit=${args.limit || 20}`);
  },
  async get_events(args: any) {
    const params = buildParams(args);
    return fetchWithRetry(`${POLYMARKET_GAMMA}/events?${params}`);
  },
  async get_event(args: any) {
    if (!args.event_id) throw new Error('event_id required');
    return fetchWithRetry(`${POLYMARKET_GAMMA}/events/${args.event_id}`);
  },
  async get_categories(args: any) {
    return fetchWithRetry(`${POLYMARKET_GAMMA}/categories`);
  },
  async get_tags(args: any) {
    return fetchWithRetry(`${POLYMARKET_GAMMA}/tags`);
  },
  async get_orderbook(args: any) {
    if (!args.token_id) throw new Error('token_id required');
    return fetchWithRetry(`${POLYMARKET_CLOB}/book?token_id=${args.token_id}`);
  },
  async get_price(args: any) {
    if (!args.token_id) throw new Error('token_id required');
    return fetchWithRetry(`${POLYMARKET_CLOB}/price?token_id=${args.token_id}&side=${args.side || 'BUY'}`);
  },
  async get_midpoint(args: any) {
    if (!args.token_id) throw new Error('token_id required');
    return fetchWithRetry(`${POLYMARKET_CLOB}/midpoint?token_id=${args.token_id}`);
  },
};

// ============ BINANCE ============

const BINANCE_API = 'https://api.binance.com/api/v3';

export const binance = {
  async get_exchange_info(args: any) {
    const url = args.symbol ? `${BINANCE_API}/exchangeInfo?symbol=${args.symbol}` : `${BINANCE_API}/exchangeInfo`;
    return fetchWithRetry(url);
  },
  async get_orderbook(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    return fetchWithRetry(`${BINANCE_API}/depth?symbol=${args.symbol}&limit=${args.limit || 100}`);
  },
  async get_trades(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    return fetchWithRetry(`${BINANCE_API}/trades?symbol=${args.symbol}&limit=${args.limit || 500}`);
  },
  async get_klines(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    const params = buildParams({ symbol: args.symbol, interval: args.interval || '1h', limit: args.limit || 100 });
    return fetchWithRetry(`${BINANCE_API}/klines?${params}`);
  },
  async get_ticker_24h(args: any) {
    const url = args.symbol ? `${BINANCE_API}/ticker/24hr?symbol=${args.symbol}` : `${BINANCE_API}/ticker/24hr`;
    return fetchWithRetry(url);
  },
  async get_ticker_price(args: any) {
    const url = args.symbol ? `${BINANCE_API}/ticker/price?symbol=${args.symbol}` : `${BINANCE_API}/ticker/price`;
    return fetchWithRetry(url);
  },
  async get_avg_price(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    return fetchWithRetry(`${BINANCE_API}/avgPrice?symbol=${args.symbol}`);
  },
};

// ============ BYBIT ============

const BYBIT_API = 'https://api.bybit.com/v5';

export const bybit = {
  async get_tickers(args: any) {
    const category = args.category || 'spot';
    const params = buildParams({ category, symbol: args.symbol });
    return fetchWithRetry(`${BYBIT_API}/market/tickers?${params}`);
  },
  async get_orderbook(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    const params = buildParams({ category: args.category || 'spot', symbol: args.symbol, limit: args.limit || 50 });
    return fetchWithRetry(`${BYBIT_API}/market/orderbook?${params}`);
  },
  async get_kline(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    const params = buildParams({ 
      category: args.category || 'spot', 
      symbol: args.symbol, 
      interval: args.interval || '60',
      limit: args.limit || 200 
    });
    return fetchWithRetry(`${BYBIT_API}/market/kline?${params}`);
  },
  async get_instruments(args: any) {
    const params = buildParams({ category: args.category || 'spot' });
    return fetchWithRetry(`${BYBIT_API}/market/instruments-info?${params}`);
  },
  async get_recent_trades(args: any) {
    if (!args.symbol) throw new Error('symbol required');
    const params = buildParams({ category: args.category || 'spot', symbol: args.symbol, limit: args.limit || 60 });
    return fetchWithRetry(`${BYBIT_API}/market/recent-trade?${params}`);
  },
};

// ============ COINBASE ============

const COINBASE_API = 'https://api.exchange.coinbase.com';

export const coinbase = {
  async get_products(args: any) {
    return fetchWithRetry(`${COINBASE_API}/products`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
  async get_product(args: any) {
    if (!args.product_id) throw new Error('product_id required (e.g., BTC-USD)');
    return fetchWithRetry(`${COINBASE_API}/products/${args.product_id}`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
  async get_product_ticker(args: any) {
    if (!args.product_id) throw new Error('product_id required');
    return fetchWithRetry(`${COINBASE_API}/products/${args.product_id}/ticker`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
  async get_product_orderbook(args: any) {
    if (!args.product_id) throw new Error('product_id required');
    const level = args.level || 1;
    return fetchWithRetry(`${COINBASE_API}/products/${args.product_id}/book?level=${level}`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
  async get_product_trades(args: any) {
    if (!args.product_id) throw new Error('product_id required');
    return fetchWithRetry(`${COINBASE_API}/products/${args.product_id}/trades?limit=${args.limit || 100}`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
  async get_product_candles(args: any) {
    if (!args.product_id) throw new Error('product_id required');
    const params = buildParams({ granularity: args.granularity || 3600 });
    return fetchWithRetry(`${COINBASE_API}/products/${args.product_id}/candles?${params}`, {
      headers: { 'User-Agent': 'XPTech-API' }
    });
  },
};

// ============ OKX ============

const OKX_API = 'https://www.okx.com/api/v5';

export const okx = {
  async get_tickers(args: any) {
    const instType = args.instType || 'SPOT';
    return fetchWithRetry(`${OKX_API}/market/tickers?instType=${instType}`);
  },
  async get_ticker(args: any) {
    if (!args.instId) throw new Error('instId required (e.g., BTC-USDT)');
    return fetchWithRetry(`${OKX_API}/market/ticker?instId=${args.instId}`);
  },
  async get_orderbook(args: any) {
    if (!args.instId) throw new Error('instId required');
    return fetchWithRetry(`${OKX_API}/market/books?instId=${args.instId}&sz=${args.sz || 20}`);
  },
  async get_candles(args: any) {
    if (!args.instId) throw new Error('instId required');
    const params = buildParams({ instId: args.instId, bar: args.bar || '1H', limit: args.limit || 100 });
    return fetchWithRetry(`${OKX_API}/market/candles?${params}`);
  },
  async get_trades(args: any) {
    if (!args.instId) throw new Error('instId required');
    return fetchWithRetry(`${OKX_API}/market/trades?instId=${args.instId}&limit=${args.limit || 100}`);
  },
  async get_instruments(args: any) {
    const instType = args.instType || 'SPOT';
    return fetchWithRetry(`${OKX_API}/public/instruments?instType=${instType}`);
  },
};

// ============ HYPERLIQUID ============

const HYPERLIQUID_API = 'https://api.hyperliquid.xyz/info';

export const hyperliquid = {
  async get_all_mids(args: any) {
    return fetchWithRetry(HYPERLIQUID_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'allMids' })
    });
  },
  async get_meta(args: any) {
    return fetchWithRetry(HYPERLIQUID_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'meta' })
    });
  },
  async get_l2_book(args: any) {
    if (!args.coin) throw new Error('coin required');
    return fetchWithRetry(HYPERLIQUID_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'l2Book', coin: args.coin })
    });
  },
  async get_user_state(args: any) {
    if (!args.user) throw new Error('user address required');
    return fetchWithRetry(HYPERLIQUID_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'clearinghouseState', user: args.user })
    });
  },
  async get_user_fills(args: any) {
    if (!args.user) throw new Error('user address required');
    return fetchWithRetry(HYPERLIQUID_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'userFills', user: args.user })
    });
  },
};

// ============ COINGECKO ============

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export const coingecko = {
  async get_price(args: any) {
    if (!args.ids) throw new Error('ids required (comma-separated coin ids like bitcoin,ethereum)');
    const params = buildParams({
      ids: args.ids,
      vs_currencies: args.vs_currencies || 'usd',
      include_24hr_change: 'true',
      include_market_cap: 'true',
    });
    return fetchWithRetry(`${COINGECKO_API}/simple/price?${params}`);
  },
  async get_coins_markets(args: any) {
    const params = buildParams({
      vs_currency: args.vs_currency || 'usd',
      order: args.order || 'market_cap_desc',
      per_page: args.per_page || 100,
      page: args.page || 1,
      sparkline: 'false',
      ids: args.ids,
    });
    return fetchWithRetry(`${COINGECKO_API}/coins/markets?${params}`);
  },
  async get_coin(args: any) {
    if (!args.id) throw new Error('id required (e.g., bitcoin)');
    return fetchWithRetry(`${COINGECKO_API}/coins/${args.id}?localization=false&tickers=false&community_data=false&developer_data=false`);
  },
  async search(args: any) {
    if (!args.query) throw new Error('query required');
    return fetchWithRetry(`${COINGECKO_API}/search?query=${encodeURIComponent(args.query)}`);
  },
  async get_trending(args: any) {
    return fetchWithRetry(`${COINGECKO_API}/search/trending`);
  },
  async get_global(args: any) {
    return fetchWithRetry(`${COINGECKO_API}/global`);
  },
};

// ============ COINMARKETCAP ============
// Note: Requires API key passed in headers

const CMC_API = 'https://pro-api.coinmarketcap.com/v1';

export const coinmarketcap = {
  async get_listings(args: any) {
    const apiKey = args.api_key || process.env.CMC_API_KEY;
    if (!apiKey) return { error: 'CMC_API_KEY required. Get one at https://coinmarketcap.com/api/' };
    const params = buildParams({ start: args.start || 1, limit: args.limit || 100, convert: args.convert || 'USD' });
    return fetchWithRetry(`${CMC_API}/cryptocurrency/listings/latest?${params}`, {
      headers: { 'X-CMC_PRO_API_KEY': apiKey }
    });
  },
  async get_quotes(args: any) {
    const apiKey = args.api_key || process.env.CMC_API_KEY;
    if (!apiKey) return { error: 'CMC_API_KEY required' };
    if (!args.symbol && !args.id) throw new Error('symbol or id required');
    const params = buildParams({ symbol: args.symbol, id: args.id, convert: args.convert || 'USD' });
    return fetchWithRetry(`${CMC_API}/cryptocurrency/quotes/latest?${params}`, {
      headers: { 'X-CMC_PRO_API_KEY': apiKey }
    });
  },
  async get_info(args: any) {
    const apiKey = args.api_key || process.env.CMC_API_KEY;
    if (!apiKey) return { error: 'CMC_API_KEY required' };
    if (!args.symbol && !args.id) throw new Error('symbol or id required');
    const params = buildParams({ symbol: args.symbol, id: args.id });
    return fetchWithRetry(`${CMC_API}/cryptocurrency/info?${params}`, {
      headers: { 'X-CMC_PRO_API_KEY': apiKey }
    });
  },
};

// ============ BITPAY ============

const BITPAY_API = 'https://bitpay.com/api';

export const bitpay = {
  async get_rates(args: any) {
    return fetchWithRetry(`${BITPAY_API}/rates`);
  },
  async get_rate(args: any) {
    if (!args.currency) throw new Error('currency required (e.g., USD, EUR)');
    return fetchWithRetry(`${BITPAY_API}/rates/${args.currency}`);
  },
  async get_currencies(args: any) {
    return fetchWithRetry(`${BITPAY_API}/currencies`);
  },
};

// ============ KALSHI ============

const KALSHI_API = 'https://api.elections.kalshi.com/trade-api/v2';

export const kalshi = {
  async get_markets(args: any) {
    const params = buildParams({ limit: args.limit || 100, status: args.status });
    return fetchWithRetry(`${KALSHI_API}/markets?${params}`);
  },
  async get_market(args: any) {
    if (!args.ticker) throw new Error('ticker required');
    return fetchWithRetry(`${KALSHI_API}/markets/${args.ticker}`);
  },
  async get_events(args: any) {
    const params = buildParams({ limit: args.limit || 100, status: args.status });
    return fetchWithRetry(`${KALSHI_API}/events?${params}`);
  },
  async get_event(args: any) {
    if (!args.event_ticker) throw new Error('event_ticker required');
    return fetchWithRetry(`${KALSHI_API}/events/${args.event_ticker}`);
  },
  async get_series(args: any) {
    return fetchWithRetry(`${KALSHI_API}/series`);
  },
};

// ============ JUPITER (Solana DEX) ============

const JUPITER_API = 'https://quote-api.jup.ag/v6';
const JUPITER_PRICE = 'https://api.jup.ag/price/v2';
const JUPITER_TOKENS = 'https://tokens.jup.ag';

export const jupiter = {
  async get_quote(args: any) {
    if (!args.inputMint || !args.outputMint || !args.amount) {
      throw new Error('inputMint, outputMint, and amount required');
    }
    const params = buildParams({
      inputMint: args.inputMint,
      outputMint: args.outputMint,
      amount: args.amount,
      slippageBps: args.slippageBps || 50,
    });
    return fetchWithRetry(`${JUPITER_API}/quote?${params}`);
  },
  async get_tokens(args: any) {
    return fetchWithRetry(`${JUPITER_TOKENS}/tokens?tags=verified`);
  },
  async get_price(args: any) {
    if (!args.ids) throw new Error('ids required (comma-separated token mints)');
    return fetchWithRetry(`${JUPITER_PRICE}?ids=${args.ids}`);
  },
};

// ============ HELIUS (Solana RPC) ============

const HELIUS_RPC = 'https://mainnet.helius-rpc.com';

export const helius = {
  async get_asset(args: any) {
    const apiKey = args.api_key || process.env.HELIUS_API_KEY;
    if (!apiKey) return { error: 'HELIUS_API_KEY required. Get one at https://helius.dev/' };
    if (!args.id) throw new Error('id (asset address) required');
    return fetchWithRetry(`${HELIUS_RPC}/?api-key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getAsset', params: { id: args.id } })
    });
  },
  async get_assets_by_owner(args: any) {
    const apiKey = args.api_key || process.env.HELIUS_API_KEY;
    if (!apiKey) return { error: 'HELIUS_API_KEY required' };
    if (!args.ownerAddress) throw new Error('ownerAddress required');
    return fetchWithRetry(`${HELIUS_RPC}/?api-key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        jsonrpc: '2.0', id: 1, method: 'getAssetsByOwner', 
        params: { ownerAddress: args.ownerAddress, page: args.page || 1, limit: args.limit || 100 } 
      })
    });
  },
  async get_signatures_for_asset(args: any) {
    const apiKey = args.api_key || process.env.HELIUS_API_KEY;
    if (!apiKey) return { error: 'HELIUS_API_KEY required' };
    if (!args.id) throw new Error('id required');
    return fetchWithRetry(`${HELIUS_RPC}/?api-key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getSignaturesForAsset', params: { id: args.id } })
    });
  },
};

// ============ SOLSCAN ============
// Pro API: https://pro-api.solscan.io/v2.0

const SOLSCAN_API = 'https://pro-api.solscan.io/v2.0';

export const solscan = {
  async get_account(args: any) {
    const token = args.api_key || process.env.SOLSCAN_API_KEY;
    if (!token) return { error: 'SOLSCAN_API_KEY required. Get one at https://solscan.io/apis' };
    if (!args.address) throw new Error('address required');
    return fetchWithRetry(`${SOLSCAN_API}/account?address=${args.address}`, {
      headers: { 'token': token }
    });
  },
  async get_token_meta(args: any) {
    const token = args.api_key || process.env.SOLSCAN_API_KEY;
    if (!token) return { error: 'SOLSCAN_API_KEY required' };
    if (!args.address) throw new Error('address (token mint) required');
    return fetchWithRetry(`${SOLSCAN_API}/token/meta?address=${args.address}`, {
      headers: { 'token': token }
    });
  },
  async get_token_holders(args: any) {
    const token = args.api_key || process.env.SOLSCAN_API_KEY;
    if (!token) return { error: 'SOLSCAN_API_KEY required' };
    if (!args.address) throw new Error('address required');
    return fetchWithRetry(`${SOLSCAN_API}/token/holders?address=${args.address}&page=${args.page || 1}&page_size=${args.page_size || 10}`, {
      headers: { 'token': token }
    });
  },
  async get_account_transactions(args: any) {
    const token = args.api_key || process.env.SOLSCAN_API_KEY;
    if (!token) return { error: 'SOLSCAN_API_KEY required' };
    if (!args.address) throw new Error('address required');
    return fetchWithRetry(`${SOLSCAN_API}/account/transactions?address=${args.address}&page=${args.page || 1}&page_size=${args.page_size || 10}`, {
      headers: { 'token': token }
    });
  },
  async get_account_tokens(args: any) {
    const token = args.api_key || process.env.SOLSCAN_API_KEY;
    if (!token) return { error: 'SOLSCAN_API_KEY required' };
    if (!args.address) throw new Error('address required');
    return fetchWithRetry(`${SOLSCAN_API}/account/tokens?address=${args.address}`, {
      headers: { 'token': token }
    });
  },
};

// ============ RAYDIUM ============

const RAYDIUM_API = 'https://api-v3.raydium.io';

export const raydium = {
  async get_pools(args: any) {
    const params = buildParams({ 
      type: args.type || 'all', 
      sort: args.sort || 'volume24h', 
      order: args.order || 'desc', 
      pageSize: args.pageSize || 10, 
      page: args.page || 1 
    });
    return fetchWithRetry(`${RAYDIUM_API}/pools/info/list?${params}`);
  },
  async get_pool(args: any) {
    if (!args.id) throw new Error('pool id required');
    return fetchWithRetry(`${RAYDIUM_API}/pools/info/ids?ids=${args.id}`);
  },
  async get_mint_price(args: any) {
    if (!args.mints) throw new Error('mints required (comma-separated)');
    return fetchWithRetry(`${RAYDIUM_API}/mint/price?mints=${args.mints}`);
  },
  async get_pool_by_mints(args: any) {
    if (!args.mint1 || !args.mint2) throw new Error('mint1 and mint2 required');
    return fetchWithRetry(`${RAYDIUM_API}/pools/info/mint?mint1=${args.mint1}&mint2=${args.mint2}&poolType=${args.poolType || 'all'}`);
  },
};

// ============ METEORA ============

const METEORA_API = 'https://dlmm-api.meteora.ag';

export const meteora = {
  async get_all_pairs(args: any) {
    return fetchWithRetry(`${METEORA_API}/pair/all`);
  },
  async get_pair(args: any) {
    if (!args.address) throw new Error('pair address required');
    return fetchWithRetry(`${METEORA_API}/pair/${args.address}`);
  },
  async get_positions_by_user(args: any) {
    if (!args.user) throw new Error('user address required');
    return fetchWithRetry(`${METEORA_API}/position/${args.user}`);
  },
};

// ============ MOONSHOT ============

const MOONSHOT_API = 'https://api.moonshot.cc/v1';

export const moonshot = {
  async get_token(args: any) {
    if (!args.address) throw new Error('token address required');
    return fetchWithRetry(`${MOONSHOT_API}/token/${args.address}`);
  },
  async get_tokens(args: any) {
    const params = buildParams({ limit: args.limit || 50, offset: args.offset || 0, sort: args.sort || 'created_at' });
    return fetchWithRetry(`${MOONSHOT_API}/tokens?${params}`);
  },
  async get_trades(args: any) {
    if (!args.address) throw new Error('token address required');
    return fetchWithRetry(`${MOONSHOT_API}/token/${args.address}/trades?limit=${args.limit || 50}`);
  },
};

// ============ DFLOW ============

const DFLOW_API = 'https://api.dflow.net/v1';

export const dflow = {
  async get_quote(args: any) {
    if (!args.inputMint || !args.outputMint || !args.amount) {
      throw new Error('inputMint, outputMint, and amount required');
    }
    const params = buildParams({
      inputMint: args.inputMint,
      outputMint: args.outputMint,
      amount: args.amount,
      slippageBps: args.slippageBps || 50,
    });
    return fetchWithRetry(`${DFLOW_API}/quote?${params}`);
  },
  async get_tokens(args: any) {
    return fetchWithRetry(`${DFLOW_API}/tokens`);
  },
};

// ============ VANISH ============

const VANISH_API = 'https://api.vanish.trade/v1';

export const vanish = {
  async get_pools(args: any) {
    return fetchWithRetry(`${VANISH_API}/pools`);
  },
  async get_quote(args: any) {
    if (!args.inputMint || !args.outputMint || !args.amount) {
      throw new Error('inputMint, outputMint, and amount required');
    }
    const params = buildParams(args);
    return fetchWithRetry(`${VANISH_API}/quote?${params}`);
  },
};

// ============ SOL INCINERATOR ============

const INCINERATOR_API = 'https://api.sol-incinerator.com/v1';

export const solincinerator = {
  async get_burnable_accounts(args: any) {
    if (!args.wallet) throw new Error('wallet address required');
    return fetchWithRetry(`${INCINERATOR_API}/accounts/${args.wallet}`);
  },
  async get_stats(args: any) {
    return fetchWithRetry(`${INCINERATOR_API}/stats`);
  },
};

// ============ PRIVACY CASH ============

const PRIVACY_CASH_API = 'https://api.privacy.cash/v1';

export const privacycash = {
  async get_pools(args: any) {
    return fetchWithRetry(`${PRIVACY_CASH_API}/pools`);
  },
  async get_stats(args: any) {
    return fetchWithRetry(`${PRIVACY_CASH_API}/stats`);
  },
};

// ============ LIGHTER ============

const LIGHTER_API = 'https://api.lighter.xyz/v1';

export const lighter = {
  async get_markets(args: any) {
    return fetchWithRetry(`${LIGHTER_API}/markets`);
  },
  async get_orderbook(args: any) {
    if (!args.market) throw new Error('market required');
    return fetchWithRetry(`${LIGHTER_API}/orderbook/${args.market}`);
  },
};

// ============ ONLYBAGS ============

const ONLYBAGS_API = 'https://api.bags.fm/v1';

export const onlybags = {
  async get_leaderboard(args: any) {
    return fetchWithRetry(`${ONLYBAGS_API}/leaderboard?limit=${args.limit || 100}`);
  },
  async get_user(args: any) {
    if (!args.address) throw new Error('address required');
    return fetchWithRetry(`${ONLYBAGS_API}/user/${args.address}`);
  },
};

// ============ GEMINI (AI) ============

const GEMINI_API = 'https://generativelanguage.googleapis.com/v1beta';

export const gemini = {
  async generate_text(args: any) {
    const apiKey = args.api_key || process.env.GEMINI_API_KEY;
    if (!apiKey) return { error: 'GEMINI_API_KEY required. Get one at https://ai.google.dev/' };
    if (!args.prompt) throw new Error('prompt required');
    return fetchWithRetry(`${GEMINI_API}/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: args.prompt }] }] })
    });
  },
  async list_models(args: any) {
    const apiKey = args.api_key || process.env.GEMINI_API_KEY;
    if (!apiKey) return { error: 'GEMINI_API_KEY required' };
    return fetchWithRetry(`${GEMINI_API}/models?key=${apiKey}`);
  },
};

// ============ GITHUB ============

const GITHUB_API = 'https://api.github.com';
const GITHUB_HEADERS = { 'Accept': 'application/vnd.github.v3+json', 'User-Agent': 'XPTech-API' };

export const github = {
  async get_repo(args: any) {
    if (!args.owner || !args.repo) throw new Error('owner and repo required');
    return fetchWithRetry(`${GITHUB_API}/repos/${args.owner}/${args.repo}`, { headers: GITHUB_HEADERS });
  },
  async get_user(args: any) {
    if (!args.username) throw new Error('username required');
    return fetchWithRetry(`${GITHUB_API}/users/${args.username}`, { headers: GITHUB_HEADERS });
  },
  async search_repos(args: any) {
    if (!args.query) throw new Error('query required');
    const params = buildParams({ q: args.query, sort: args.sort || 'stars', per_page: args.per_page || 10 });
    return fetchWithRetry(`${GITHUB_API}/search/repositories?${params}`, { headers: GITHUB_HEADERS });
  },
  async get_repo_issues(args: any) {
    if (!args.owner || !args.repo) throw new Error('owner and repo required');
    const params = buildParams({ state: args.state || 'open', per_page: args.per_page || 10 });
    return fetchWithRetry(`${GITHUB_API}/repos/${args.owner}/${args.repo}/issues?${params}`, { headers: GITHUB_HEADERS });
  },
  async get_repo_pulls(args: any) {
    if (!args.owner || !args.repo) throw new Error('owner and repo required');
    const params = buildParams({ state: args.state || 'open', per_page: args.per_page || 10 });
    return fetchWithRetry(`${GITHUB_API}/repos/${args.owner}/${args.repo}/pulls?${params}`, { headers: GITHUB_HEADERS });
  },
};

// ============ REDDIT ============

const REDDIT_API = 'https://www.reddit.com';

export const reddit = {
  async get_subreddit_posts(args: any) {
    if (!args.subreddit) throw new Error('subreddit required');
    return fetchWithRetry(`${REDDIT_API}/r/${args.subreddit}/${args.sort || 'hot'}.json?limit=${args.limit || 25}`);
  },
  async get_post_comments(args: any) {
    if (!args.subreddit || !args.post_id) throw new Error('subreddit and post_id required');
    return fetchWithRetry(`${REDDIT_API}/r/${args.subreddit}/comments/${args.post_id}.json`);
  },
  async search(args: any) {
    if (!args.query) throw new Error('query required');
    const params = buildParams({ q: args.query, sort: args.sort || 'relevance', limit: args.limit || 25 });
    return fetchWithRetry(`${REDDIT_API}/search.json?${params}`);
  },
  async get_user(args: any) {
    if (!args.username) throw new Error('username required');
    return fetchWithRetry(`${REDDIT_API}/user/${args.username}/about.json`);
  },
};

// ============ TWITTER/X ============
// Note: Requires Bearer token

export const twitter = {
  async search_tweets(args: any) {
    const token = args.bearer_token || process.env.TWITTER_BEARER_TOKEN;
    if (!token) return { error: 'TWITTER_BEARER_TOKEN required. Get one at https://developer.twitter.com/' };
    if (!args.query) throw new Error('query required');
    const params = buildParams({ query: args.query, max_results: args.max_results || 10 });
    return fetchWithRetry(`https://api.twitter.com/2/tweets/search/recent?${params}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
  async get_user(args: any) {
    const token = args.bearer_token || process.env.TWITTER_BEARER_TOKEN;
    if (!token) return { error: 'TWITTER_BEARER_TOKEN required' };
    if (!args.username) throw new Error('username required');
    return fetchWithRetry(`https://api.twitter.com/2/users/by/username/${args.username}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ DISCORD ============
// Note: Requires Bot token

export const discord = {
  async get_guild(args: any) {
    const token = args.bot_token || process.env.DISCORD_BOT_TOKEN;
    if (!token) return { error: 'DISCORD_BOT_TOKEN required' };
    if (!args.guild_id) throw new Error('guild_id required');
    return fetchWithRetry(`https://discord.com/api/v10/guilds/${args.guild_id}`, {
      headers: { 'Authorization': `Bot ${token}` }
    });
  },
  async get_channels(args: any) {
    const token = args.bot_token || process.env.DISCORD_BOT_TOKEN;
    if (!token) return { error: 'DISCORD_BOT_TOKEN required' };
    if (!args.guild_id) throw new Error('guild_id required');
    return fetchWithRetry(`https://discord.com/api/v10/guilds/${args.guild_id}/channels`, {
      headers: { 'Authorization': `Bot ${token}` }
    });
  },
};

// ============ SLACK ============
// Note: Requires OAuth token

export const slack = {
  async list_channels(args: any) {
    const token = args.token || process.env.SLACK_TOKEN;
    if (!token) return { error: 'SLACK_TOKEN required' };
    return fetchWithRetry(`https://slack.com/api/conversations.list?limit=${args.limit || 100}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
  async get_channel_history(args: any) {
    const token = args.token || process.env.SLACK_TOKEN;
    if (!token) return { error: 'SLACK_TOKEN required' };
    if (!args.channel) throw new Error('channel required');
    return fetchWithRetry(`https://slack.com/api/conversations.history?channel=${args.channel}&limit=${args.limit || 100}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ LINKEDIN ============
// Note: Requires OAuth token

export const linkedin = {
  async get_profile(args: any) {
    const token = args.token || process.env.LINKEDIN_TOKEN;
    if (!token) return { error: 'LINKEDIN_TOKEN required (OAuth 2.0)' };
    return fetchWithRetry('https://api.linkedin.com/v2/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ SOUNDCLOUD ============

const SOUNDCLOUD_API = 'https://api.soundcloud.com';

export const soundcloud = {
  async search_tracks(args: any) {
    const clientId = args.client_id || process.env.SOUNDCLOUD_CLIENT_ID;
    if (!clientId) return { error: 'SOUNDCLOUD_CLIENT_ID required' };
    if (!args.query) throw new Error('query required');
    return fetchWithRetry(`${SOUNDCLOUD_API}/tracks?q=${encodeURIComponent(args.query)}&client_id=${clientId}&limit=${args.limit || 20}`);
  },
  async get_user(args: any) {
    const clientId = args.client_id || process.env.SOUNDCLOUD_CLIENT_ID;
    if (!clientId) return { error: 'SOUNDCLOUD_CLIENT_ID required' };
    if (!args.user_id) throw new Error('user_id required');
    return fetchWithRetry(`${SOUNDCLOUD_API}/users/${args.user_id}?client_id=${clientId}`);
  },
};

// ============ SUPABASE ============

export const supabase = {
  async query(args: any) {
    if (!args.url || !args.key) return { error: 'url and key (anon key) required' };
    if (!args.table) throw new Error('table required');
    const params = buildParams({ select: args.select || '*' });
    return fetchWithRetry(`${args.url}/rest/v1/${args.table}?${params}`, {
      headers: { 'apikey': args.key, 'Authorization': `Bearer ${args.key}` }
    });
  },
};

// ============ REDIS ============
// Note: Redis is typically accessed via client library, not HTTP

export const redis = {
  async info(args: any) {
    return { message: 'Redis is accessed via direct connection, not HTTP API. Use redis:// connection string.' };
  },
};

// ============ PINATA (IPFS) ============

const PINATA_API = 'https://api.pinata.cloud';

export const pinata = {
  async list_pins(args: any) {
    const jwt = args.jwt || process.env.PINATA_JWT;
    if (!jwt) return { error: 'PINATA_JWT required. Get one at https://pinata.cloud/' };
    return fetchWithRetry(`${PINATA_API}/data/pinList?status=pinned&pageLimit=${args.limit || 10}`, {
      headers: { 'Authorization': `Bearer ${jwt}` }
    });
  },
  async pin_json(args: any) {
    const jwt = args.jwt || process.env.PINATA_JWT;
    if (!jwt) return { error: 'PINATA_JWT required' };
    if (!args.json) throw new Error('json required');
    return fetchWithRetry(`${PINATA_API}/pinning/pinJSONToIPFS`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${jwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ pinataContent: args.json, pinataMetadata: { name: args.name || 'xptech-pin' } })
    });
  },
};

// ============ GOOGLE API ============

export const googleapi = {
  async list_drive_files(args: any) {
    const token = args.token || process.env.GOOGLE_TOKEN;
    if (!token) return { error: 'GOOGLE_TOKEN required (OAuth 2.0)' };
    return fetchWithRetry(`https://www.googleapis.com/drive/v3/files?pageSize=${args.pageSize || 10}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ GOOGLE CALENDAR ============

export const googlecalendar = {
  async list_events(args: any) {
    const token = args.token || process.env.GOOGLE_TOKEN;
    if (!token) return { error: 'GOOGLE_TOKEN required (OAuth 2.0)' };
    const calendarId = args.calendarId || 'primary';
    return fetchWithRetry(`https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?maxResults=${args.maxResults || 10}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ SALESFORCE ============

export const salesforce = {
  async query(args: any) {
    if (!args.instance_url || !args.token) return { error: 'instance_url and token required' };
    if (!args.soql) throw new Error('soql query required');
    return fetchWithRetry(`${args.instance_url}/services/data/v58.0/query?q=${encodeURIComponent(args.soql)}`, {
      headers: { 'Authorization': `Bearer ${args.token}` }
    });
  },
};

// ============ PAYPAL ============

const PAYPAL_API = 'https://api-m.paypal.com/v2';

export const paypal = {
  async get_order(args: any) {
    const token = args.token || process.env.PAYPAL_TOKEN;
    if (!token) return { error: 'PAYPAL_TOKEN required (OAuth 2.0)' };
    if (!args.order_id) throw new Error('order_id required');
    return fetchWithRetry(`${PAYPAL_API}/checkout/orders/${args.order_id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
  },
};

// ============ STRIPE ============

const STRIPE_API = 'https://api.stripe.com/v1';

export const stripe = {
  async list_customers(args: any) {
    const key = args.secret_key || process.env.STRIPE_SECRET_KEY;
    if (!key) return { error: 'STRIPE_SECRET_KEY required' };
    return fetchWithRetry(`${STRIPE_API}/customers?limit=${args.limit || 10}`, {
      headers: { 'Authorization': `Bearer ${key}` }
    });
  },
  async get_balance(args: any) {
    const key = args.secret_key || process.env.STRIPE_SECRET_KEY;
    if (!key) return { error: 'STRIPE_SECRET_KEY required' };
    return fetchWithRetry(`${STRIPE_API}/balance`, {
      headers: { 'Authorization': `Bearer ${key}` }
    });
  },
};

// ============ TWILIO ============

export const twilio = {
  async get_account(args: any) {
    if (!args.account_sid || !args.auth_token) return { error: 'account_sid and auth_token required' };
    const auth = Buffer.from(`${args.account_sid}:${args.auth_token}`).toString('base64');
    return fetchWithRetry(`https://api.twilio.com/2010-04-01/Accounts/${args.account_sid}.json`, {
      headers: { 'Authorization': `Basic ${auth}` }
    });
  },
};

// ============ MAILCHIMP ============

export const mailchimp = {
  async get_lists(args: any) {
    const key = args.api_key || process.env.MAILCHIMP_API_KEY;
    if (!key) return { error: 'MAILCHIMP_API_KEY required' };
    const dc = key.split('-')[1] || 'us1';
    return fetchWithRetry(`https://${dc}.api.mailchimp.com/3.0/lists`, {
      headers: { 'Authorization': `Bearer ${key}` }
    });
  },
};

// ============ EXPORT ALL ============

export const apiClients: Record<string, Record<string, Function>> = {
  polymarket,
  binance,
  bybit,
  coinbase,
  okx,
  hyperliquid,
  coingecko,
  coinmarketcap,
  bitpay,
  kalshi,
  jupiter,
  helius,
  solscan,
  raydium,
  meteora,
  moonshot,
  dflow,
  vanish,
  'sol-incinerator': solincinerator,
  'privacy-cash': privacycash,
  lighter,
  onlybags,
  gemini,
  github,
  reddit,
  twitter,
  discord,
  slack,
  linkedin,
  soundcloud,
  supabase,
  redis,
  pinata,
  'google-api': googleapi,
  'google-calendar': googlecalendar,
  salesforce,
  paypal,
  stripe,
  twilio,
  mailchimp,
};

export function getImplementedAgents(): string[] {
  return Object.keys(apiClients);
}

export function getAgentTools(agent: string): string[] {
  const client = apiClients[agent];
  if (!client) return [];
  return Object.keys(client);
}

export async function executeAgentTool(agent: string, tool: string, args: any): Promise<any> {
  const client = apiClients[agent];
  if (!client) {
    throw new Error(`Agent '${agent}' not found`);
  }
  
  const fn = client[tool];
  if (!fn) {
    throw new Error(`Tool '${tool}' not found. Available: ${Object.keys(client).join(', ')}`);
  }
  
  return fn(args);
}
