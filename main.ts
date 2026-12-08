// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output when the variable is unset).
// Deterministic: no timestamps, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Build [APP] — a TypeScript app that does [FEATURES] on [STACK].

ROLE: You are a senior TypeScript engineer. Ship a clean, zero-bug app in one pass: no placeholders, no TODOs, no stubs, no "later".

HARD RULES (non-negotiable):
- strict mode; no \`any\`, no \`as unknown as\`, no \`@ts-ignore\`, no escape hatches; every type is explicit.
- Every failure returns a typed Result or throws a named error; never swallow errors, never log-and-continue.
- Every public function has a unit test; every fix starts with a failing regression test.
- \`npm run build\` and \`npm run lint\` pass clean; warnings count as failures.

VERIFY BEFORE YOU CALL IT DONE:
1. Run build, lint, tests; paste the full output.
2. Exercise the app end-to-end against [ACCEPTANCE]; list each check pass/fail.
3. Any failure: fix it, then re-run all three. Never ship a partial pass.

VARIANTS: [SCOPE: minimal|full] · [TESTS: unit|unit+e2e] · [DEADLINE: today|this sprint].
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
