"use client";

import { Input } from "@/components/eds/input";
import { Search } from "lucide-react";

export function AtomsGallerySearch({
  placeholder,
  value,
  onChange,
  ariaLabel,
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
}) {
  return (
    <div className="components-gallery__search-row">
      <Input
        size="md"
        className="w-full max-w-md"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        leadingIcon={<Search className="size-4 text-[var(--text-tertiary)]" />}
        clearable
        onClear={() => onChange("")}
        aria-label={ariaLabel}
      />
    </div>
  );
}