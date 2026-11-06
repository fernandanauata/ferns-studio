// Lets plain Node run the design system's .ts and .tsx token files with no
// extra dependency: Node's own stripTypeScriptTypes removes the types.
// Only for files without JSX (Tokens.tsx and TokenPrimitives.ts qualify).
import { register } from "node:module"
register("./ts-loader.mjs", import.meta.url)
