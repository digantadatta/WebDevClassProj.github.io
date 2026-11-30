// Checks that local href/src targets in the HTML files exist (case-sensitive,
// as on GitHub Pages). External links, anchors and mailto/tel are skipped.
const fs = require("fs");
const path = require("path");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules" || e.name === ".github") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

// Case-sensitive existence check, independent of the host file system.
function existsExact(target) {
  const parts = path.resolve(target).split(path.sep);
  let cur = parts[0] + path.sep;
  for (const part of parts.slice(1)) {
    if (!fs.existsSync(cur) || !fs.readdirSync(cur).includes(part)) return false;
    cur = path.join(cur, part);
  }
  return true;
}

let bad = 0;
for (const file of walk(".")) {
  const html = fs.readFileSync(file, "utf8");
  const re = /\b(?:href|src)\s*=\s*"([^"]*)"/gi;
  let m;
  while ((m = re.exec(html))) {
    const url = m[1].trim();
    if (!url || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) continue;
    const clean = decodeURIComponent(url.split(/[?#]/)[0]);
    const target = clean.startsWith("/")
      ? path.join(".", clean)
      : path.join(path.dirname(file), clean);
    if (!existsExact(target)) {
      console.log(`::warning file=${file}::Broken local link: ${url}`);
      bad++;
    }
  }
}
console.log(bad ? `${bad} broken local link(s) found` : "All local links OK");
process.exit(bad ? 1 : 0);
