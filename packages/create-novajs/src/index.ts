#!/usr/bin/env node
import { mkdirSync, cpSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
let name = "my-novajs-game";
let template = "basic";

for (const arg of args) {
  if (arg.startsWith("--template=")) {
    template = arg.split("=")[1];
  } else if (!arg.startsWith("--")) {
    name = arg;
  }
}

const templateDir = resolve(__dirname, "..", `template${template === "basic" ? "" : "-" + template}`);
const target = resolve(process.cwd(), name);

if (!existsSync(templateDir)) {
  console.error(`Unknown template "${template}". Available: basic, platformer`);
  process.exit(1);
}

if (existsSync(target)) {
  console.error(`Target directory "${name}" already exists.`);
  process.exit(1);
}

mkdirSync(target, { recursive: true });
cpSync(templateDir, target, { recursive: true });

console.log(`Created ${name} (template: ${template}). Next steps:`);
console.log(`  cd ${name}`);
console.log(`  npm install`);
console.log(`  npm run dev`);
