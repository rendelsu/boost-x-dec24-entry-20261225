// Boost X entry for make.fun bounty boost-x-daily-20261224-2000.
// The entry is four quote posts by @TrialMemeKing, each quoting a different
// @makefunai pool post and carrying make.fun plus the play code
// makefun-tower-sloop-spatula. This program copies POSTS.json from the
// repository root to the output directory and exits 0.

import { copyFileSync, mkdirSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

process.umask(0o022);
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const target = join(outDir, 'POSTS.json');
copyFileSync(join(botDir, 'POSTS.json'), target);
chmodSync(target, 0o644);
console.log('POSTS.json copied: 4 quote posts for boost-x-daily-20261224-2000');
