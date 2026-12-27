import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, in the plant's own wounded voice: the joke is not thirst
// but the indignity of watching care lavished on the plastic neighbour.
const line =
  "I didn't die of thirst; I died watching your neighbour lovingly water the plastic plant beside me for nine straight days.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 200) throw new Error(`entry is ${text.length} chars, limit is 200`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  if (!/plant/i.test(text)) throw new Error("entry must mention the plant");
  if (/https?:|@/.test(text)) throw new Error("entry must carry no links or account names");
  if ((text.match(/[.!?]/g) ?? []).length !== 1) throw new Error("entry must be exactly one sentence");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
