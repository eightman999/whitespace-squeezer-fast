// Byte-level whitespace normalizer. One pass over each file with two
// flags: `atContent` tracks whether the current line has emitted a
// non-blank byte yet, and `queuedBlank` remembers that at least one
// space or tab was seen since the last content byte. The queued blank
// becomes a single space only when the next content byte arrives, so
// leading runs and trailing runs vanish and interior runs collapse.
// Byte-wise processing is UTF-8 safe because 0x09, 0x0a and 0x20 can
// never occur as continuation bytes of a multibyte sequence.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAB = 0x09;
const NEWLINE = 0x0a;
const SPACE = 0x20;

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

for (const entry of readdirSync(inputDir)) {
  if (!entry.endsWith(".in")) continue;

  const src = readFileSync(join(inputDir, entry));
  const dst = Buffer.allocUnsafe(src.length);
  let length = 0;
  let atContent = false;
  let queuedBlank = false;

  for (let i = 0; i < src.length; i++) {
    const byte = src[i];
    if (byte === NEWLINE) {
      dst[length++] = NEWLINE;
      atContent = false;
      queuedBlank = false;
    } else if (byte === SPACE || byte === TAB) {
      if (atContent) queuedBlank = true;
    } else {
      if (queuedBlank) {
        dst[length++] = SPACE;
        queuedBlank = false;
      }
      dst[length++] = byte;
      atContent = true;
    }
  }

  writeFileSync(join(outputDir, entry.slice(0, -3) + ".out"), dst.subarray(0, length));
}
