import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BYTE_TAB = 0x09;
const BYTE_LF = 0x0a;
const BYTE_SPACE = 0x20;

function isBlank(byte: number): boolean {
  return byte === BYTE_SPACE || byte === BYTE_TAB;
}

// Collapses every run of spaces/tabs to a single space and strips
// leading/trailing blanks on each line. Operates directly on bytes, so
// multibyte UTF-8 sequences pass through unmodified (tab, newline and
// space can never appear inside a multibyte sequence).
function normalize(src: Buffer): Buffer {
  const out = Buffer.allocUnsafe(src.length);
  let written = 0;
  let lineHasContent = false;
  let pendingBlank = false;

  for (const byte of src) {
    if (byte === BYTE_LF) {
      out[written++] = byte;
      lineHasContent = false;
      pendingBlank = false;
      continue;
    }
    if (isBlank(byte)) {
      pendingBlank ||= lineHasContent;
      continue;
    }
    if (pendingBlank) {
      out[written++] = BYTE_SPACE;
      pendingBlank = false;
    }
    out[written++] = byte;
    lineHasContent = true;
  }

  return out.subarray(0, written);
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  mkdirSync(outputDir, { recursive: true });

  for (const name of readdirSync(inputDir)) {
    if (!name.endsWith(".in")) continue;
    const input = readFileSync(join(inputDir, name));
    const outputName = name.slice(0, -".in".length) + ".out";
    writeFileSync(join(outputDir, outputName), normalize(input));
  }
}

main();
