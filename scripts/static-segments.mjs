// Next's static export on Windows writes segment paths as nested directories.
// Static hosts receive the dotted segment names requested by the App Router.
import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";

async function visit(directory, routeDirectory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(source, routeDirectory ?? (entry.name.startsWith("__next.") ? directory : undefined));
    } else if (routeDirectory && entry.name.endsWith(".txt")) {
      const alias = path.relative(routeDirectory, source).split(path.sep).join(".");
      await copyFile(source, path.join(routeDirectory, alias));
    }
  }
}

await visit("out");
