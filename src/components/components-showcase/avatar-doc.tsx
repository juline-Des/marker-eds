import { AvatarDocPage } from "@/components/components-showcase/avatar-doc-page";
import { countShowcaseAvatarItemsWithSvg } from "@/lib/showcase-avatar-inventory";

export function AvatarDoc() {
  return <AvatarDocPage svgBackedCount={countShowcaseAvatarItemsWithSvg()} />;
}