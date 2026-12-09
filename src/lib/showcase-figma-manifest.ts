import cryptoManifest from "@/data/figma/showcase-crypto.json";
import iconsManifest from "@/data/figma/showcase-icons.json";

export const showcaseIconManifestNames = iconsManifest.names;
export const showcaseCryptoManifestNames = cryptoManifest.names;

export function showcaseIconManifestCount(): number {
  return iconsManifest.names.length;
}

export function showcaseCryptoManifestCount(): number {
  return cryptoManifest.names.length;
}