import { resolve } from "path";

export function launchRoot(argv: readonly string[], cwd: string, defaultApp = false): string | undefined {
  // The default Electron executable also takes the app path before user arguments.
  const args = argv.slice(defaultApp ? 2 : 1);
  const path = args.find((arg) => arg.length > 0 && !arg.startsWith("-"));
  return path ? resolve(cwd, path) : undefined;
}
