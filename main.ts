import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I practiced my apology in the mirror, and honestly, I have already forgiven myself for both of us.";

if (line.trim().length === 0) throw new Error("Output must not be empty.");
if (line.length > 150) throw new Error("Output must be at most 150 characters.");
if (line.trim().split(/\s+/u).length > 20) throw new Error("Output must be at most 20 words.");
if (/[\r\n]/u.test(line)) throw new Error("Output must not contain line breaks.");
if (Buffer.byteLength(line, "utf8") !== 98) throw new Error("Output must be exactly 98 bytes.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
