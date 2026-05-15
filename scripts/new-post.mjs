#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const VALID_CATEGORIES = [
  "finance",
  "spiritual",
  "tech",
  "business",
  "books",
  "lifestyle",
];

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

const rl = readline.createInterface({ input, output });

const title = (await rl.question("Title: ")).trim();
if (!title) {
  console.error("Title is required.");
  process.exit(1);
}

const categoryRaw = (
  await rl.question(`Category (${VALID_CATEGORIES.join("/")}): `)
).trim().toLowerCase();
if (!VALID_CATEGORIES.includes(categoryRaw)) {
  console.error(`Category must be one of: ${VALID_CATEGORIES.join(", ")}`);
  process.exit(1);
}

const excerpt = (await rl.question("Short excerpt (one sentence): ")).trim();

rl.close();

const slug = slugify(title);
const filename = `${slug}.md`;
const filepath = path.join(POSTS_DIR, filename);

if (fs.existsSync(filepath)) {
  console.error(`File already exists: ${filepath}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

const body = `---
title: "${title.replace(/"/g, '\\"')}"
date: "${today}"
category: "${categoryRaw}"
excerpt: "${excerpt.replace(/"/g, '\\"')}"
draft: true
---

Write your post here. Set \`draft: false\` in the frontmatter to publish.
`;

fs.mkdirSync(POSTS_DIR, { recursive: true });
fs.writeFileSync(filepath, body, "utf8");

console.log(`\nCreated: ${path.relative(process.cwd(), filepath)}`);
console.log("Open it, write, then set draft: false when ready to publish.");
