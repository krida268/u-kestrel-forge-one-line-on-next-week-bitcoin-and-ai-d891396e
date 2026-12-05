import { mkdirSync as ensureDir, writeFileSync as saveText } from "node:fs";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const prediction =
  "Next week Bitcoin will bounce to $52,000 on ten thousand agents reading the same oversold signal — then crash when they all take profit in the same second.";

ensureDir(targetDir, { recursive: true });
saveText(targetDir + "/entry.txt", prediction + "\n");
