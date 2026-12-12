import { readdir, readFile, access } from "node:fs/promises";
import { join } from "node:path";
const root = process.cwd();
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const failures = [];
if (!pkg.dependencies?.firebase) failures.push("Firebase client SDK is missing.");
for (const name of ["firebase-admin", "@google-cloud/firestore"]) if (pkg.dependencies?.[name] || pkg.devDependencies?.[name]) failures.push("Privileged server SDK must not be bundled: " + name);
for (const file of ["service-account.json", "google-credentials.json"]) { try { await access(join(root, file)); failures.push("Unexpected privileged credential file: " + file); } catch {} }
async function scan(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) await scan(path);
    else if (/\.(ts|tsx|js|jsx)$/.test(item.name)) {
      const source = await readFile(path, "utf8");
      if (/-----BEGIN PRIVATE KEY-----|"type"\s*:\s*"service_account"/.test(source)) failures.push("Possible privileged credential found in " + path);
      if (/\b(writeBatch|runTransaction|addDoc|setDoc|updateDoc|deleteDoc)\s*\(/.test(source)) failures.push("Firestore write API is prohibited in read-only phase: " + path);
    }
  }
}
await scan(join(root, "src"));
if (failures.length) { console.error("Web safety check FAILED:"); for (const failure of failures) console.error("- " + failure); process.exit(1); }
console.log("Web safety check passed: Firebase client only; Firestore writes and privileged credentials are absent.");
