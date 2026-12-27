#!/usr/bin/env node
import { mkdirSync, cpSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const templateDir = resolve(__dirname, "..", "template");

const name = process.argv[2] ?? "my-novajs-game";
const target = resolve(process.cwd(), name);

if (existsSync(target)) {
  console.error(`Target directory "${name}" already exists.`);
  process.exit(1);
}

mkdirSync(target, { recursive: true });
cpSync(templateDir, target, { recursive: true });

console.log(`Created ${name}. Next steps:`);
console.log(`  cd ${name}`);
console.log(`  npm install`);
console.log(`  npm run dev`);
