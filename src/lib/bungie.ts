export const BUNGIE_CDN = "https://www.bungie.net";

export function bungieIcon(path: string | undefined | null): string {
  return path ? `${BUNGIE_CDN}${path}` : "/placeholder-icon.png";
}
