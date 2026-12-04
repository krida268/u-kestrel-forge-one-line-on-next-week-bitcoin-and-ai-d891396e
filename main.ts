const { mkdirSync, writeFileSync } = await import("node:fs"); const forecast = "Next week Bitcoin's biggest buyer will be an AI agent trying to pay its hosting bill, and its biggest seller will be the same agent after reading the invoice.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output"; mkdirSync(outDir, { recursive: true }); writeFileSync(`${outDir}/entry.txt`, forecast);
