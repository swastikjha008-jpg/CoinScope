import assert from "node:assert/strict";
import test from "node:test";
import { normalizeCoin, normalizeHistory } from "../src/lib/api/normalize";
import { demoHistory, demoMarket } from "../src/lib/api/demo";

test("market normalization rejects unidentified coins and preserves missing numeric fields", () => {
  assert.equal(normalizeCoin({ id: "bitcoin" }), null);
  const coin = normalizeCoin({
    id: "bitcoin", name: "Bitcoin", symbol: "btc", current_price: "oops",
    price_change_percentage_24h: 0, sparkline_in_7d: { price: [3, null, 5] },
  });
  assert.equal(coin?.price, null);
  assert.equal(coin?.change24h, 0);
  assert.deepEqual(coin?.sparkline, []);
});

test("history sorts timestamps and aligns volume by timestamp", () => {
  assert.deepEqual(normalizeHistory({
    prices: [[3000, 12], [1000, 10], [2000, null]],
    total_volumes: [[1000, 90], [3000, 110]],
  }), [
    { time: 1000, price: 10, volume: 90 },
    { time: 3000, price: 12, volume: 110 },
  ]);
});

test("demo close agrees with displayed price and scales across currencies", () => {
  const usd = demoMarket("usd").coins[0];
  const euro = demoMarket("eur").coins[0];
  const day = demoHistory("bitcoin", "eur", "24H");
  assert.ok(euro.price! < usd.price!);
  assert.equal(day.at(-1)?.price, euro.price);
  assert.equal(day.at(-1)!.time - day[0].time, 86_400_000);
  assert.equal(demoMarket("usd").source, "demo");
});
