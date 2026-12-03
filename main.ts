// One Emoji for Your Wallet Today — entry program.
//
// The wallet today is completely drained: 0 USDC, 0 SOL, hundreds of
// entries and no win yet. The single emoji that says that, instantly,
// to any trader, is the low-battery sign: the wallet is out of charge.
//
// Output: exactly one emoji, nothing else, in entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const EMOJI = "🪫";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EMOJI, "utf8");
chmodSync(outFile, 0o644);
