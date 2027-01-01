// Fills src/data/prices.ts from a price list.
//   node scripts/import-prices.mjs prices.csv
// The CSV needs an "id" column (the number in /products/<id>) and a "price"
// column in rupees. Rows with an empty price are skipped. Other columns, like
// name or brand, are ignored. Existing prices not in the file are kept.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, "src/data/prices.ts");
const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/import-prices.mjs prices.csv");
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") row.push(cell), (cell = "");
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell), rows.push(row), (row = []), (cell = "");
    } else cell += ch;
  }
  if (cell || row.length) row.push(cell), rows.push(row);
  return rows.filter((r) => r.some((c) => c.trim()));
}

const rows = parseCsv((await readFile(input, "utf8")).replace(/^\uFEFF/, ""));
const header = rows[0].map((h) => h.trim().toLowerCase());
const idCol = header.indexOf("id");
const priceCol = header.findIndex((h) => h === "price" || h.startsWith("price"));
if (idCol < 0 || priceCol < 0) throw new Error('The CSV needs "id" and "price" columns');

const current = await readFile(target, "utf8");
const prices = new Map(
  [...current.matchAll(/^\s*(\d+):\s*([\d.]+),/gm)].map((m) => [Number(m[1]), Number(m[2])])
);

let added = 0;
const problems = [];
for (const [index, row] of rows.slice(1).entries()) {
  const id = Number(row[idCol]?.trim());
  const raw = (row[priceCol] ?? "").replace(/[₹,\s]|rs\.?/gi, "");
  if (!raw) continue;
  const price = Number(raw);
  if (!Number.isInteger(id) || !Number.isFinite(price) || price <= 0) {
    problems.push(`row ${index + 2}: ${row.join(",")}`);
    continue;
  }
  prices.set(id, Math.round(price * 100) / 100);
  added++;
}

const body = [...prices.entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([id, price]) => `  ${id}: ${price},`)
  .join("\n");
const next = current.replace(
  /export const prices: Record<number, number> = \{[\s\S]*?\n\};/,
  `export const prices: Record<number, number> = {\n${body}\n};`
);
await writeFile(target, next);
console.log(`Set ${added} prices (${prices.size} in total).`);
if (problems.length) console.log(`Skipped ${problems.length} rows:\n${problems.join("\n")}`);
