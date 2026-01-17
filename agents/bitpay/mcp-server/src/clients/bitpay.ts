/**
 * BitPay API Client
 * 
 * Reference: https://developer.bitpay.com/docs/getting-started
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface Invoice {
  id: string;
  guid: string;
  token: string;
  price: number;
  currency: string;
  orderId?: string;
  itemDesc?: string;
  status: 'new' | 'paid' | 'confirmed' | 'complete' | 'expired' | 'invalid';
  exceptionStatus: boolean | string;
  url: string;
  amountPaid: number;
  invoiceTime: number;
  expirationTime: number;
  transactions: Array<{
    txid: string;
    amount: number;
    confirmations: number;
  }>;
}

export interface Payout {
  id: string;
  recipientId: string;
  token: string;
  amount: number;
  currency: string;
  ledgerCurrency: string;
  status: 'new' | 'funded' | 'processing' | 'complete' | 'cancelled';
  requestDate: string;
  email: string;
}

export interface Bill {
  id: string;
  token: string;
  number: string;
  name: string;
  email?: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'new' | 'paid' | 'complete';
  url: string;
  items: Array<{
    description: string;
    price: number;
    quantity: number;
  }>;
  currency: string;
}

export interface Rate {
  code: string;
  name: string;
  rate: number;
}

export interface LedgerEntry {
  type: string;
  amount: number;
  code: string;
  description: string;
  timestamp: string;
  id: string;
}

export interface Settlement {
  id: string;
  accountId: string;
  currency: string;
  status: 'new' | 'processing' | 'complete';
  dateCreated: string;
  totalAmount: number;
}

// ============ Client ============

export class BitPayClient extends BaseClient {
  constructor(apiToken: string, testnet = false) {
    super({ apiToken, testnet });
  }

  // ========== Invoices ==========

  async createInvoice(params: {
    price: number;
    currency: string;
    orderId?: string;
    itemDesc?: string;
    notificationURL?: string;
    redirectURL?: string;
    closeURL?: string;
    buyer?: {
      name?: string;
      email?: string;
      address1?: string;
      city?: string;
      state?: string;
      zip?: string;
      country?: string;
    };
    posData?: string;
  }): Promise<Invoice> {
    return this.request({
      method: 'POST',
      path: '/invoices',
      body: params,
    });
  }

  async getInvoice(id: string): Promise<Invoice> {
    return this.request({
      method: 'GET',
      path: `/invoices/${id}`,
    });
  }

  async getInvoices(params?: {
    dateStart?: string;
    dateEnd?: string;
    status?: string;
    orderId?: string;
    limit?: number;
    offset?: number;
  }): Promise<Invoice[]> {
    return this.request({
      method: 'GET',
      path: '/invoices',
      params,
    });
  }

  // ========== Payouts ==========

  async createPayout(params: {
    amount: number;
    currency: string;
    ledgerCurrency: string;
    recipientId: string;
    email: string;
    reference?: string;
    notificationURL?: string;
    label?: string;
    message?: string;
  }): Promise<Payout> {
    return this.request({
      method: 'POST',
      path: '/payouts',
      body: params,
    });
  }

  async getPayout(id: string): Promise<Payout> {
    return this.request({
      method: 'GET',
      path: `/payouts/${id}`,
    });
  }

  async getPayouts(params?: {
    startDate?: string;
    endDate?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<Payout[]> {
    return this.request({
      method: 'GET',
      path: '/payouts',
      params,
    });
  }

  async cancelPayout(id: string): Promise<{ status: string }> {
    return this.request({
      method: 'DELETE',
      path: `/payouts/${id}`,
    });
  }

  // ========== Bills ==========

  async createBill(params: {
    number: string;
    name: string;
    email?: string;
    currency: string;
    dueDate: string;
    items: Array<{
      description: string;
      price: number;
      quantity: number;
    }>;
    address1?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  }): Promise<Bill> {
    return this.request({
      method: 'POST',
      path: '/bills',
      body: params,
    });
  }

  async getBill(id: string): Promise<Bill> {
    return this.request({
      method: 'GET',
      path: `/bills/${id}`,
    });
  }

  async getBills(params?: {
    status?: string;
  }): Promise<Bill[]> {
    return this.request({
      method: 'GET',
      path: '/bills',
      params,
    });
  }

  // ========== Rates ==========

  async getRates(baseCurrency?: string): Promise<Rate[]> {
    const path = baseCurrency ? `/rates/${baseCurrency}` : '/rates';
    return this.request({
      method: 'GET',
      path,
    });
  }

  async getRate(baseCurrency: string, currency: string): Promise<Rate> {
    return this.request({
      method: 'GET',
      path: `/rates/${baseCurrency}/${currency}`,
    });
  }

  // ========== Ledger ==========

  async getLedger(params: {
    currency: string;
    startDate?: string;
    endDate?: string;
  }): Promise<LedgerEntry[]> {
    return this.request({
      method: 'GET',
      path: `/ledgers/${params.currency}`,
      params: {
        startDate: params.startDate,
        endDate: params.endDate,
      },
    });
  }

  // ========== Settlements ==========

  async getSettlements(params?: {
    startDate?: string;
    endDate?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<Settlement[]> {
    return this.request({
      method: 'GET',
      path: '/settlements',
      params,
    });
  }

  async getSettlement(id: string): Promise<Settlement> {
    return this.request({
      method: 'GET',
      path: `/settlements/${id}`,
    });
  }

  // ========== Currencies ==========

  async getCurrencies(): Promise<Array<{
    code: string;
    symbol: string;
    precision: number;
    name: string;
    plural: string;
    alts: string;
    minimum: number;
    sanctioned: boolean;
    decimals: number;
    payoutFields: string[];
  }>> {
    return this.request({
      method: 'GET',
      path: '/currencies',
    });
  }

  // ========== Utility ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getRates('BTC');
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
