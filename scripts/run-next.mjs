import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const wasmDir = path.join(rootDir, "node_modules", "@next", "swc-wasm-nodejs");
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");

const args = process.argv.slice(2);
const env = {
  ...process.env,
  NEXT_TEST_WASM_DIR: process.env.NEXT_TEST_WASM_DIR || wasmDir,
};

const child = spawn(process.execPath, [nextBin, ...args], {
  cwd: rootDir,
  env,
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
