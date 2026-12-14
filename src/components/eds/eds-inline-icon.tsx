"use client";

export function EdsInlineIcon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/eds/icons/${encodeURIComponent(name)}.svg`}
      alt=""
      width={size}
      height={size}
      className="block shrink-0"
    />
  );
}