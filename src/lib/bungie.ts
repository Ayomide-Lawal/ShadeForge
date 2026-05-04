export const BUNGIE_CDN = "https://www.bungie.net";
export const PLACEHOLDER_ICON = "/placeholder-icon.svg";

export function bungieIcon(path: string | undefined | null): string {
  return path ? `${BUNGIE_CDN}${path}` : PLACEHOLDER_ICON;
}
