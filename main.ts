// Deterministic BotArena bidding strategy.
// Note: pass when no valid bid exists (size > capacity left, or ceiling not
// above the 3-points-per-unit cost). Otherwise bid cost plus a scarcity-
// priced share (60-80%) of the surplus between cost and ceiling: the scarcer
// remaining capacity is against the orders left, the larger the share kept
// as margin. Seat 2 bids one point lower because seat 1 wins equal bids.
// The bid is clamped into (cost, ceiling], so every bid is valid, and the
// same input always produces the same output bytes.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function decide(order: number, size: number, ceiling: number, capacity: number, seat: number): string {
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) return "pass";
  const surplus = ceiling - cost;
  const ordersLeft = Math.max(1, 31 - order);
  const scarcity = Math.max(0, Math.min(1, 1 - capacity / (3 * ordersLeft)));
  const share = 0.6 + 0.2 * scarcity;
  let bid = cost + Math.max(1, Math.round(surplus * share));
  if (seat === 2) bid -= 1;
  bid = Math.max(cost + 1, Math.min(ceiling, bid));
  return String(bid);
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUT_DIR || "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const text = readFileSync(join(inputDir, file), "utf8");
    const lines = text.split("\n").filter((l) => l.trim().length > 0);
    const n = Number(lines[0]);
    const answers: string[] = [];
    for (let i = 1; i <= n; i++) {
      const parts = lines[i].trim().split(/\s+/).map(Number);
      answers.push(decide(parts[0], parts[1], parts[2], parts[3], parts[4]));
    }
    writeFileSync(join(outputDir, file.replace(/\.in$/, ".out")), answers.join("\n") + "\n");
  }
}

main();
