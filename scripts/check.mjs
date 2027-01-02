// Type check with short output: skips generated .next/ errors and caps the list.
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"

const hook = process.argv.includes("--hook")
const MAX = 15

if (hook) {
  // Avoid a loop: if Claude is already continuing because of this hook, let it stop.
  try {
    if (JSON.parse(readFileSync(0, "utf8")).stop_hook_active) process.exit(0)
  } catch {}
}

const tsc = "node_modules/typescript/bin/tsc"
if (!existsSync(tsc)) {
  if (!hook) console.error("Falta instalar dependencias: npm install")
  process.exit(hook ? 0 : 1)
}

const run = spawnSync(process.execPath, [tsc, "--noEmit", "--pretty", "false"], { encoding: "utf8" })
const errors = (run.stdout ?? "")
  .split(/\r?\n/)
  .filter((line) => /error TS\d+/.test(line) && !line.startsWith(".next/"))

if (errors.length === 0) {
  if (!hook) console.log("OK: sin errores de tipos")
  process.exit(0)
}

console.error(errors.slice(0, MAX).join("\n"))
if (errors.length > MAX) console.error(`... y ${errors.length - MAX} más`)
process.exit(hook ? 2 : 1)
