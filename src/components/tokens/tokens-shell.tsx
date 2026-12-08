"use client";

import { ShowcasePageAnchors } from "@/components/showcase/showcase-page-anchors";
import {
  ShowcasePageHeader,
  ShowcaseWithAnchors,
} from "@/components/showcase/showcase-page-header";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import { tokenAnchorItems } from "@/data/tokens/sections";
import "@/styles/tokens-showcase.css";

export function TokensShell({ children }: { children: React.ReactNode }) {
  const { copy } = useShowcaseLocale();

  return (
    <ShowcaseWithAnchors
      anchors={
        <ShowcasePageAnchors
          items={tokenAnchorItems}
          heading={copy.anchorsOnThisPage}
        />
      }
    >
      {children}
    </ShowcaseWithAnchors>
  );
}

export function TokensPageHeader() {
  const { copy } = useShowcaseLocale();
  return <ShowcasePageHeader title={copy.tokensTitle} lead={copy.tokensLead} />;
}

export function TokensSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="tokens-showcase__section">
      <h2 className="tokens-showcase__section-title">{title}</h2>
      {children}
    </section>
  );
}

export function TokensSubsection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="tokens-showcase__subsection">
      <h3 className="tokens-showcase__subsection-title">{title}</h3>
      {children}
    </div>
  );
}