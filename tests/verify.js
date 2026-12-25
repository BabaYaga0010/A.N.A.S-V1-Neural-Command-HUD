const { execSync } = require("child_process");
const fs = require("fs");

const files = ["main.js", "preload.js"];
let failed = [];

for (const f of files) {
  try {
    execSync(`node --check ${f}`, { stdio: "pipe" });
    console.log(`OK   ${f}`);
  } catch (e) {
    failed.push(f);
    console.log(`FAIL ${f}: ${e.message}`);
  }
}

try {
  JSON.parse(fs.readFileSync("package.json", "utf8"));
  console.log(`OK   package.json`);
} catch (e) {
  failed.push("package.json");
  console.log(`FAIL package.json: ${e.message}`);
}

console.log(`\n${files.length + 1 - failed.length}/${files.length + 1} checks OK`);
process.exit(failed.length ? 1 : 0);
