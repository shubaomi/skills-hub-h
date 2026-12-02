import { userInfo } from "node:os";

// These paths are opened on the user's machine. Build tracing must not package the builder's profile.
export function runtimeHomeDirectory() {
  const configuredHome = process.platform === "win32" ? process.env.USERPROFILE : process.env.HOME;
  return configuredHome || userInfo().homedir;
}
