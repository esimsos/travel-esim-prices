#!/usr/bin/env node
// Refreshes data/ from the live eSIM SOS open feeds. Node 18+, no dependencies.
// Usage: node scripts/update.js
const fs = require("fs");
const path = require("path");

const FEED = "https://esimsos.net/feeds/esim-prices.json";
const INSIGHTS = "https://esimsos.net/data/insights.json";
const DATA = path.join(__dirname, "..", "data");

const csvCell = (v) => {
  const t = v == null ? "" : String(v);
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const feed = await getJson(FEED);
  if (!Array.isArray(feed.plans) || feed.plans.length === 0) throw new Error("feed has no plans");
  const insights = await getJson(INSIGHTS);
  feed.plans = feed.plans.filter((p) => p.country_code !== "RU"); // Russia is not a travel destination for this dataset

  const cols = ["country_code", "country", "gb", "days", "price_rub", "price_usd", "url"];
  const rows = feed.plans.map((p) =>
    [p.country_code, p.country_ru, p.data_gb, p.validity_days, p.price_rub, p.price_usd, p.url].map(csvCell).join(",")
  );

  fs.mkdirSync(DATA, { recursive: true });
  fs.writeFileSync(path.join(DATA, "esim-prices.json"), JSON.stringify(feed, null, 2) + "\n");
  fs.writeFileSync(path.join(DATA, "esim-prices.csv"), [cols.join(","), ...rows].join("\n") + "\n");
  fs.writeFileSync(path.join(DATA, "insights.json"), JSON.stringify(insights, null, 2) + "\n");

  const codes = new Set(feed.plans.map((p) => p.country_code)).size;
  console.log(`${feed.plans.length} plans, ${codes} country codes, checked_at ${feed.checked_at}, rub_rate ${feed.rub_rate}`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
