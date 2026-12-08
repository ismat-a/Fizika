import { readFile } from "node:fs/promises";

const index = JSON.parse(await readFile("content/topics/index.json", "utf8"));
for (const entry of index.topics) {
  const topic = JSON.parse(await readFile(`content/topics/${entry.path}`, "utf8"));
  for (const field of ["id", "title", "stage", "objectives", "status"]) {
    if (!(field in topic)) throw new Error(`${entry.path}: missing ${field}`);
  }
  if (topic.id !== entry.id) throw new Error(`${entry.path}: id mismatch`);
}
console.log(`Validated ${index.topics.length} topic file(s).`);
