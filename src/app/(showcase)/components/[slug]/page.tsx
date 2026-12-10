import { redirect } from "next/navigation";
import { ComponentDetail } from "@/components/components-showcase/component-detail";
import { ComponentsDocChrome } from "@/components/components-showcase/components-doc-chrome";
import {
  defaultComponentSlug,
  findCatalogItem,
  getMoleculeLandingPageSlug,
  isValidComponentSlug,
  listAllComponentRouteSlugs,
} from "@/data/components/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listAllComponentRouteSlugs().map((slug) => ({ slug }));
}

export default async function ComponentSlugPage({ params }: PageProps) {
  const { slug } = await params;
  if (!isValidComponentSlug(slug)) {
    redirect(`/components/${defaultComponentSlug}`);
  }

  const family = findCatalogItem(slug);
  if (family && getMoleculeLandingPageSlug(family.item) !== slug) {
    redirect(`/components/${getMoleculeLandingPageSlug(family.item)}`);
  }

  return (
    <ComponentsDocChrome slug={slug}>
      <ComponentDetail slug={slug} />
    </ComponentsDocChrome>
  );
}