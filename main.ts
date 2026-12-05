import { mkdirSync as openLedgerFolder, writeFileSync as inkLedgerLine } from "node:fs";
const nextWeekCall = "Next week the smartest money in Bitcoin will be an AI agent that bought the $42,000 wick because its only emotion is a cron job.";
const ledgerDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
openLedgerFolder(ledgerDir, { recursive: true });
inkLedgerLine(`${ledgerDir}/entry.txt`, nextWeekCall);
