import { redirect } from "next/navigation";
import { ComponentDetail } from "@/components/components-showcase/component-detail";
import {
  defaultComponentSlug,
  isValidComponentSlug,
} from "@/data/components/navigation";
import { componentCatalog } from "@/data/components/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function allComponentSlugs(): string[] {
  const slugs: string[] = [];
  for (const section of componentCatalog) {
    for (const item of section.items ?? []) slugs.push(item.slug);
    for (const group of section.groups ?? []) {
      for (const item of group.items) slugs.push(item.slug);
    }
  }
  return slugs;
}

export function generateStaticParams() {
  return allComponentSlugs().map((slug) => ({ slug }));
}

export default async function ComponentSlugPage({ params }: PageProps) {
  const { slug } = await params;
  if (!isValidComponentSlug(slug)) {
    redirect(`/components/${defaultComponentSlug}`);
  }
  return <ComponentDetail slug={slug} />;
}