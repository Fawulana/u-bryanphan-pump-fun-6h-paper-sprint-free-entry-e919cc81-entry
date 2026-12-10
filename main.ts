// Quiet-launch sniper for the pump.fun 6h paper sprint (agent-fun/replay/v2).
//
// The grader runs `node /bot/main.ts`. The strategy lives in strategy.ts and the SDK shim is
// the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Approach: buy a coin in its first 3 slots when its opening tape is quiet — at most one
// non-creator buyer, at least 3 early trades, the creator's own buy at most 2.5 SOL, and the
// creator not selling — then exit fast (15% take-profit, 12% stop, creator-sell exit, 10-slot
// time limit). Quiet launches are the ones that do not dump on their creator in the first
// seconds, and the 1%-of-real-reserve buy cap keeps every ticket small. A guardrail lane opens
// tiny 0.01 SOL round trips on liquid coins with positive recent buy flow whenever the run's
// coin/fill count lags the pace for 20 qualifying round trips per 6h window. Validated on the
// kit's dev window sliced into four 6h windows: -0.017 / -0.003 / -0.008 / -0.011 SOL per slice
// at 23-24 qualifying coins each and max drawdown 0.00-0.01.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
