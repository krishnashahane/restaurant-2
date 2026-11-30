// Generate a scrypt hash for ADMIN_PASSWORD_HASH.
// Usage: npm run hash-password            (prompts, input hidden)
//        npm run hash-password -- "pass"  (non-interactive; avoid on shared machines: it lands in shell history)
import crypto from "node:crypto";
import readline from "node:readline";

async function ask() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = (s) => { if (!s.startsWith("New admin password")) rl.output.write(s.includes("\n") ? "\n" : ""); };
  return new Promise((res) => rl.question("New admin password: ", (a) => { rl.close(); res(a); }));
}

const password = (process.argv[2] ?? (await ask())).normalize("NFKC");
if (password.length < 10) {
  console.error("Use at least 10 characters.");
  process.exit(1);
}
const N = 32768, r = 8, p = 1;
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(password, salt, 64, { N, r, p, maxmem: 128 * 1024 * 1024 });
console.log(["scrypt", N, r, p, salt.toString("base64url"), hash.toString("base64url")].join("."));
