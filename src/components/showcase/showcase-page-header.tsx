export function ShowcasePageHeader({
  title,
  lead,
}: {
  title: string;
  lead?: React.ReactNode;
}) {
  return (
    <header className="tokens-showcase__header">
      <div className="tokens-showcase__title-row">
        <h1 className="tokens-showcase__title">{title}</h1>
      </div>
      {lead ? <p className="tokens-showcase__lead">{lead}</p> : null}
    </header>
  );
}

export function ShowcaseWithAnchors({
  children,
  anchors,
}: {
  children: React.ReactNode;
  anchors: React.ReactNode;
}) {
  return (
    <div className="showcase-with-anchors tokens-showcase">
      <div className="showcase-inner-page">{children}</div>
      {anchors}
    </div>
  );
}