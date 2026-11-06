import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { stripTypeScriptTypes } from "node:module"

export async function load(url, context, nextLoad) {
  if (/\.(ts|tsx)$/.test(url)) {
    const source = await readFile(fileURLToPath(url), "utf8")
    return { format: "module", source: stripTypeScriptTypes(source), shortCircuit: true }
  }
  return nextLoad(url, context)
}
