/**
 * Build identity of this deployment.
 *
 * `APP_VERSION` is baked into the image (Dockerfile build arg, exported as an env
 * var in both the build and the runtime stage):
 *   - release image (tag vX.Y.Z)  -> "X.Y.Z"
 *   - preprod image (main branch) -> "main-<7 hex of the commit sha>"
 *   - no value (local dev, CI)    -> "dev"
 * `ved-deployer` greps this exact string in /api/health after `up`.
 */
const RELEASE_VERSION = /^\d+\.\d+\.\d+$/;

export function getVersion(env: Record<string, string | undefined> = process.env): string {
  const version = env.APP_VERSION?.trim();
  return version ? version : "dev";
}

/** Only a plain X.Y.Z build is a production release; everything else is kept out of search engines. */
export function isRelease(version: string = getVersion()): boolean {
  return RELEASE_VERSION.test(version);
}
