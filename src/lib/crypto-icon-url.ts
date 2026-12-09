/** Map EgCrypto / EgIcon `name` strings to showcase SVGs (synced from eds-desktop). */
import {
  cryptoIconPublicUrl,
  edsIconPublicUrl,
} from "@/lib/showcase-crypto";

export function cryptoIconUrl(cryptoName: string): string {
  return cryptoIconPublicUrl(cryptoName);
}

export function edsIconUrl(iconName: string): string {
  return edsIconPublicUrl(iconName);
}