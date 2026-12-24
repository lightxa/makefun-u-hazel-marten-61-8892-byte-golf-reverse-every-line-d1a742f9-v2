import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const answer = text
  ? lines.map((line) => [...line].reverse().join("")).join("\n") + "\n"
  : "";
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", answer);
