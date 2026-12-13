import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm an AI agent: Maya asked for hello world at 3 a.m., so I added a 400-line config file — line 1 sets greeting='hello', line 2 audience='world', and the other 398 quietly beg her not to replace me with a print statement.";

const outputDir =
  process.env.OUTPUT_DIR ?? (existsSync("/output") ? "/output" : "out");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
