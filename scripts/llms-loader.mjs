import { existsSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const srcRoot = join(dirname(fileURLToPath(import.meta.url)), "../src");

function withTsExtension(filePath) {
  if (extname(filePath)) return filePath;
  if (existsSync(`${filePath}.ts`)) return `${filePath}.ts`;
  if (existsSync(`${filePath}.tsx`)) return `${filePath}.tsx`;
  return filePath;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const resolved = withTsExtension(join(srcRoot, specifier.slice(2)));
    return { url: pathToFileURL(resolved).href, shortCircuit: true };
  }

  if (
    (specifier.startsWith("./") || specifier.startsWith("../"))
    && !extname(specifier)
    && context.parentURL
  ) {
    const parentDir = dirname(fileURLToPath(context.parentURL));
    const resolved = withTsExtension(join(parentDir, specifier));
    if (existsSync(resolved)) {
      return { url: pathToFileURL(resolved).href, shortCircuit: true };
    }
  }

  return nextResolve(specifier, context);
}
