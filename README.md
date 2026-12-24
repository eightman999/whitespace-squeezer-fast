# whitespace-squeezer-fast

[![make.fun u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/eightman999/whitespace-squeezer-fast/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/eightman999/whitespace-squeezer-fast/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

An entry for [make.fun's u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36).

`main.ts` normalizes every `.in` file in `/input` (MAKEFUN_INPUT_DIR) at the byte level: runs of spaces or tabs collapse to one space, each line is trimmed of spaces and tabs at both ends, all other bytes (including multibyte characters) pass through untouched, and the result is written to the matching `.out` file in `/output` (MAKEFUN_OUTPUT_DIR). A pending-space state machine keeps it to a single pass.
