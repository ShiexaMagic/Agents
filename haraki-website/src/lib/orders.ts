import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Locale } from "@/i18n/config";
import type { DeliveryMethod, PaymentMethod } from "./shop/checkout-validation";
import type { PricedOrder } from "./shop/pricing";

/**
 * ORDER STORAGE
 * -------------
 * A deliberately small, swappable interface. The default implementation stores orders in a
 * JSON file (./.data/orders.json, configurable with ORDERS_DATA_DIR) — fine for local
 * development and a single self-hosted server.
 *
 * TODO(production): Vercel (and most serverless hosts) have a READ-ONLY, non-shared filesystem,
 * so orders written there are lost. Before taking real orders, implement `OrderStore` with a
 * real database — e.g. Vercel Postgres / Neon, Supabase, or Upstash Redis — and return it
 * from `getOrderStore()` below. Nothing else in the app needs to change.
 */

export type OrderStatus =
  | "new" // offline payment (cash / bank transfer): waiting to be processed by staff
  | "pending_payment" // card payment started, waiting for the bank
  | "paid"
  | "payment_failed"
  | "refunded"
  | "cancelled";

export type Order = PricedOrder & {
  reference: string;
  createdAt: string;
  updatedAt: string;
  locale: Locale;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  customer: { name: string; phone: string; email: string };
  delivery: { method: DeliveryMethod; address?: string; district?: string };
  notes?: string;
  payment?: {
    provider: "bog";
    providerOrderId?: string;
    providerStatus?: string;
    history: { at: string; status: string; source: "create" | "callback" | "receipt" }[];
  };
};

export interface OrderStore {
  create(order: Order): Promise<void>;
  get(reference: string): Promise<Order | null>;
  /** Atomically read-modify-write one order. Return null from `fn` to leave it unchanged. */
  update(reference: string, fn: (order: Order) => Order | null): Promise<Order | null>;
}

export function newOrderReference(date = new Date()) {
  const ymd = date.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = randomBytes(4).toString("hex").toUpperCase().slice(0, 6);
  return `HRK-${ymd}-${rand}`;
}

class JsonFileOrderStore implements OrderStore {
  private file: string;
  /** Serialises writes inside this process. */
  private queue: Promise<unknown> = Promise.resolve();

  constructor(dir: string) {
    this.file = path.join(dir, "orders.json");
  }

  private async readAll(): Promise<Record<string, Order>> {
    try {
      return JSON.parse(await readFile(this.file, "utf8"));
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") return {};
      throw err;
    }
  }

  private async writeAll(data: Record<string, Order>) {
    await mkdir(path.dirname(this.file), { recursive: true });
    const tmp = `${this.file}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
    await rename(tmp, this.file);
  }

  private exclusive<T>(fn: () => Promise<T>): Promise<T> {
    const run = this.queue.then(fn, fn);
    this.queue = run.catch(() => undefined);
    return run;
  }

  create(order: Order) {
    return this.exclusive(async () => {
      const all = await this.readAll();
      if (all[order.reference]) throw new Error(`Order ${order.reference} already exists`);
      all[order.reference] = order;
      await this.writeAll(all);
    });
  }

  async get(reference: string) {
    const all = await this.readAll();
    return all[reference] ?? null;
  }

  update(reference: string, fn: (order: Order) => Order | null) {
    return this.exclusive(async () => {
      const all = await this.readAll();
      const current = all[reference];
      if (!current) return null;
      const next = fn(structuredClone(current));
      if (!next) return current;
      all[reference] = { ...next, updatedAt: new Date().toISOString() };
      await this.writeAll(all);
      return all[reference];
    });
  }
}

let store: OrderStore | null = null;

export function getOrderStore(): OrderStore {
  // TODO(production): return new PostgresOrderStore(...) / SupabaseOrderStore(...) here.
  const dir = process.env.ORDERS_DATA_DIR
    ? path.resolve(/* turbopackIgnore: true */ process.env.ORDERS_DATA_DIR)
    : path.join(process.cwd(), ".data");
  store ??= new JsonFileOrderStore(dir);
  return store;
}
