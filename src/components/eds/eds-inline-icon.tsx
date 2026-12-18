"use client";

export function EdsInlineIcon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/eds/icons/${encodeURIComponent(name)}.svg`}
      alt=""
      width={size}
      height={size}
      className={className ? `block shrink-0 ${className}` : "block shrink-0"}
    />
  );
}