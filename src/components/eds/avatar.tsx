"use client";

import { useState } from "react";
import {
  avatarAssetPublicUrl,
  isWeb3AvatarName,
  web3AvatarMonogram,
} from "@/lib/showcase-avatar-manifest";
import { cn } from "@/lib/cn";
import "@/styles/eds-avatar.css";

export type AvatarSize = "xs" | "lg" | "xl" | "2xl";

const sizeClass: Record<AvatarSize, string> = {
  xs: "eds-avatar--xs",
  lg: "eds-avatar--lg",
  xl: "eds-avatar--xl",
  "2xl": "eds-avatar--2xl",
};

export type AvatarProps = {
  name: string;
  size?: AvatarSize;
  className?: string;
  alt?: string;
};

export function Avatar({
  name,
  size = "lg",
  className,
  alt = "",
}: AvatarProps) {
  const [useFallback, setUseFallback] = useState(false);
  const web3 = isWeb3AvatarName(name);

  return (
    <span
      className={cn("eds-avatar", sizeClass[size], className)}
      data-name={name}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    >
      {!useFallback ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="eds-avatar__img"
          src={avatarAssetPublicUrl(name)}
          alt={alt}
          onError={() => setUseFallback(true)}
        />
      ) : web3 ? (
        <span className="eds-avatar__web3" aria-hidden>
          {web3AvatarMonogram(name)}
        </span>
      ) : (
        <span className="eds-avatar__missing" aria-hidden />
      )}
    </span>
  );
}