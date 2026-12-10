"use client";

import { ShowcasePageHeader } from "@/components/showcase/showcase-page-header";
import "@/styles/tokens-showcase.css";
import "@/styles/components-showcase.css";

export function ComponentsDocLayout({
  title,
  lead,
  afterTitle,
  afterLead,
  compactHeader,
  children,
}: {
  title: string;
  lead?: string;
  afterTitle?: React.ReactNode;
  afterLead?: React.ReactNode;
  compactHeader?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="showcase-inner-page tokens-showcase">
      <ShowcasePageHeader
        title={title}
        lead={lead}
        afterTitle={afterTitle}
        afterLead={afterLead}
        compactHeader={compactHeader}
      />
      {children}
    </div>
  );
}