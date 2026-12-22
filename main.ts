import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Crack the egg into sizzling garlicky chili crisp and baste with the red oil until edges turn lacy-crisp and the yolk stays molten: crunchy, spicy, rich, done in three minutes.";

const outputPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
