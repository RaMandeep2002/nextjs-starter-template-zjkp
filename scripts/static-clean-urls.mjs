/* Runs after the static build (npm run build:static).

   Next.js writes each page as out/<path>.html, so /about only works on hosts
   that map it to about.html. This copies every page to out/<path>/index.html
   as well, so /about, /about/ and /about.html all load, whichever way the
   host resolves paths. */
import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const SKIP = new Set(["index.html", "404.html", "500.html", "_not-found.html", "_global-error.html"]);

let copied = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name !== "_next") walk(path);
    } else if (name.endsWith(".html") && !(dir === OUT && SKIP.has(name))) {
      const target = join(dir, name.slice(0, -".html".length));
      mkdirSync(target, { recursive: true });
      copyFileSync(path, join(target, "index.html"));
      copied++;
    }
  }
}

walk(OUT);
console.log(`[static-clean-urls] ${copied} pages also written as <path>/index.html`);
