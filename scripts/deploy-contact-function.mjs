/* Deploys the contact form's Catalyst function (catalyst/functions/contact)
   to the Catalyst Development environment:  npm run deploy:contact-function

   1. Compiles src/lib/contact.ts and its imports into the function's dist/.
   2. Installs the function's own packages.
   3. Copies the CRM and captcha settings from .env.local into the function's
      catalyst-config.json for the deploy only, then puts the file back, so
      no secret is ever left on disk or committed. Values are never printed.
   4. Runs `catalyst deploy --only functions:contact`.

   Needs the Catalyst CLI, logged in to the right account, with catalyst/
   linked to the project (catalyst/.catalystrc). Production is promoted from
   the Catalyst console, not from here. */
import { execSync, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import nextEnv from "@next/env";

const ROOT = resolve(import.meta.dirname, "..");
const FN = resolve(ROOT, "catalyst/functions/contact");
const CONFIG = resolve(FN, "catalyst-config.json");

// Settings the function reads (src/lib/contact.ts, zoho-lead.ts, turnstile.ts)
const KEYS = [
  "ZOHO_CRM_CLIENT_ID",
  "ZOHO_CRM_CLIENT_SECRET",
  "ZOHO_CRM_REFRESH_TOKEN",
  "ZOHO_CRM_ACCOUNTS_URL",
  "ZOHO_CRM_API_URL",
  "ZOHO_CRM_LEAD_SOURCE",
  "ZOHO_CRM_LAYOUT_ID",
  "TURNSTILE_SECRET_KEY",
  "TURNSTILE_HOSTNAMES",
];
const REQUIRED = ["ZOHO_CRM_CLIENT_ID", "ZOHO_CRM_CLIENT_SECRET", "ZOHO_CRM_REFRESH_TOKEN", "TURNSTILE_SECRET_KEY"];

const { combinedEnv } = nextEnv.loadEnvConfig(ROOT, false, { info() {}, error() {} });
const missing = REQUIRED.filter((k) => !combinedEnv[k]);
if (missing.length) {
  console.error(`Missing in .env.local: ${missing.join(", ")}`);
  process.exit(1);
}

console.log("Building the function code…");
execSync("npm run build:contact-function", { cwd: ROOT, stdio: "inherit" });
execSync("npm install --omit=dev --no-audit --no-fund", { cwd: FN, stdio: "inherit" });

const original = readFileSync(CONFIG, "utf8");
const config = JSON.parse(original);
const env = { ...config.deployment.env_variables };
for (const k of KEYS) if (combinedEnv[k]) env[k] = combinedEnv[k];

/* The captcha is only accepted from the site's own addresses: the hostnames
   in CORS_ORIGINS (the sites allowed to call the function) are added. */
const hosts = new Set(
  (env.TURNSTILE_HOSTNAMES || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean),
);
for (const origin of (env.CORS_ORIGINS || "").split(",")) {
  try {
    hosts.add(new URL(origin.trim()).hostname);
  } catch {}
}
env.TURNSTILE_HOSTNAMES = [...hosts].join(",");
config.deployment.env_variables = env;

let status = 1;
try {
  writeFileSync(CONFIG, JSON.stringify(config, null, 2) + "\n");
  console.log(`Deploying with settings: ${Object.keys(env).join(", ")}`);
  status = spawnSync("catalyst", ["deploy", "--only", "functions:contact", "-ni"], {
    cwd: resolve(ROOT, "catalyst"),
    stdio: ["ignore", "inherit", "inherit"],
  }).status ?? 1;
} finally {
  writeFileSync(CONFIG, original); // secrets out of the file again
}
process.exit(status);
