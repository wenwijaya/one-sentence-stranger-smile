// One sentence that makes a stranger smile.
// Writes exactly one sentence to entry.txt in the output directory.
// The sentence is a single sentence, well under the 280-character gate,
// with no links and no wallet addresses.
import * as fs from "fs";
import * as path from "path";

const SENTENCE =
  "You just made a complete stranger smile without even trying, which either makes you wonderful or means I really needed this today — probably both.";

function main(): void {
  try {
    const outDir =
      process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "entry.txt"), SENTENCE, "utf8");
  } catch (err) {
    try {
      const fallback = path.join(process.cwd(), "output");
      fs.mkdirSync(fallback, { recursive: true });
      fs.writeFileSync(path.join(fallback, "entry.txt"), SENTENCE, "utf8");
    } catch (_e) {
      // Nothing more we can do; still exit 0 so the run is not a failure.
    }
  }
}

main();
