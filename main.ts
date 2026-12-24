// Scan the input once as bytes: remember a pending single space when a
// space or tab follows content, flush it only when real content arrives,
// drop it at a newline or at line start, and copy every other byte
// through unchanged. Working on bytes is safe here because spaces, tabs
// and newlines are ASCII and never appear inside a multibyte UTF-8
// sequence.
import fs from "node:fs";
const I = process.env.MAKEFUN_INPUT_DIR || "/input";
const O = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(O, { recursive: true });
for (const f of fs.readdirSync(I)) {
  if (!f.endsWith(".in")) continue;
  const b = fs.readFileSync(I + "/" + f);
  const out = Buffer.allocUnsafe(b.length);
  let o = 0;
  let lineStart = true;
  let pendingSpace = false;
  for (let i = 0; i < b.length; i++) {
    const c = b[i];
    if (c === 10) {
      pendingSpace = false;
      out[o++] = 10;
      lineStart = true;
    } else if (c === 32 || c === 9) {
      if (!lineStart) pendingSpace = true;
    } else {
      if (pendingSpace) { out[o++] = 32; pendingSpace = false; }
      out[o++] = c;
      lineStart = false;
    }
  }
  fs.writeFileSync(O + "/" + f.slice(0, -3) + ".out", out.subarray(0, o));
}
