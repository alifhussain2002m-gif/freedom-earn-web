import { readdir, readFile, access } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const failures = [];
const forbiddenDeps = ["firebase", "firebase-admin", "@firebase/app", "@firebase/firestore", "@firebase/auth"];
for (const name of forbiddenDeps) {
  if (pkg.dependencies?.[name] || pkg.devDependencies?.[name]) failures.push("Unexpected Firebase dependency: " + name);
}
const forbiddenFiles = ["firebase.json", ".firebaserc", "google-services.json", "service-account.json"];
for (const file of forbiddenFiles) {
  try { await access(join(root, file)); failures.push("Unexpected live-backend config file: " + file); } catch {}
}
async function scan(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) await scan(path);
    else if (/\\.(ts|tsx|js|jsx)$/.test(item.name)) {
      const source = await readFile(path, "utf8");
      if (/from\\s+["'](?:firebase|@firebase)\\//.test(source) || /require\\(["'](?:firebase|@firebase)\\//.test(source)) {
        failures.push("Firebase SDK import found in " + path);
      }
      if (/AIza[0-9A-Za-z_-]{30,}/.test(source) || /-----BEGIN PRIVATE KEY-----/.test(source)) {
        failures.push("Possible credential found in " + path);
      }
    }
  }
}
await scan(join(root, "src"));
if (failures.length) {
  console.error("Preview isolation check FAILED:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("Preview isolation check passed: no Firebase SDK, live config, or obvious credentials.");
