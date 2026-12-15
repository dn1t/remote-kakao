#!/usr/bin/env node
//
// Prints the GitHub release notes for a version tag, taken from its section in CHANGELOG.md.
//
// Usage:
//   $ ./scripts/release-notes.ts v3.0.0
//
// Notes:
// - CHANGELOG.md is hard-wrapped, but release notes keep line breaks, so wrapped lines are joined.
// - The notes end with the version's compare link from the bottom of CHANGELOG.md.
//

import * as fs from "node:fs";

const tag = process.argv[2];
if (!tag?.startsWith("v")) {
  console.error("Usage: release-notes.ts <tag>, for example v3.0.0");
  process.exit(1);
}

const version = tag.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const changelog = fs.readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
const section = changelog.match(
  new RegExp(`^## \\[${version}\\] - \\S+\\n([\\s\\S]*?)(?=^## )`, "m"),
);
const link = changelog.match(new RegExp(`^\\[${version}\\]: (\\S+)$`, "m"));
if (!section || !link) {
  console.error(`CHANGELOG.md has no section or link for ${tag}`);
  process.exit(1);
}

const notes = section[1].trim().replace(/\n(?!\n|- |#)\s*/g, " ");
process.stdout.write(`${notes}\n\n**Full Changelog**: ${link[1]}\n`);
