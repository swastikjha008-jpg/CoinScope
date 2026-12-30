import assert from "node:assert/strict";
import test from "node:test";
import { buildDailyMovers, nextUtcDay, utcDay } from "../src/lib/daily-movers";
import { demoDailyMovers, demoDetails } from "../src/lib/api/demo";

const day = "2026-12-30";

test("ranks the largest gains and losses together and ignores unavailable or flat moves", () => {
  const coins = [
    { id: "a", change24h: 7, rank: 1 },
    { id: "b", change24h: -21, rank: 2 },
    { id: "c", change24h: 14, rank: 3 },
    { id: "d", change24h: null, rank: 4 },
    { id: "e", change24h: 0, rank: 5 },
    { id: "f", change24h: -14, rank: 6 },
  ].map((coin) => ({ ...coin, name: coin.id, symbol: coin.id, image: null, price: 10 }));
  const snapshot = buildDailyMovers(coins, day, day + "T04:30:00.000Z", "coingecko");

  assert.deepEqual(snapshot.coins.map(({ id }) => id), ["b", "c", "f", "a"]);
  assert.equal(snapshot.universe, 6);
  assert.equal(snapshot.gain?.id, "c");
  assert.equal(snapshot.loss?.id, "b");
  assert.equal(snapshot.capturedAt, day + "T04:30:00.000Z");
});

test("the daily boundary is midnight UTC, including month and year changes", () => {
  assert.equal(utcDay(new Date("2026-12-31T19:00:00-05:00")), "2027-01-01");
  assert.equal(nextUtcDay("2026-12-31"), Date.parse("2027-01-01T00:00:00.000Z"));
});

test("demo mode can show all 50 ranked coins and every row opens a demo coin", () => {
  const snapshot = demoDailyMovers("usd", day);
  assert.equal(snapshot.coins.length, 50);
  assert.equal(snapshot.source, "demo");
  assert.deepEqual(snapshot, demoDailyMovers("usd", day));
  assert.notDeepEqual(snapshot.coins, demoDailyMovers("usd", "2026-12-31").coins);
  assert.ok(snapshot.coins.every(({ id }) => demoDetails(id, "usd")));
  assert.equal(demoDetails("litecoin", "usd")?.ath, null);
});
