"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShowcaseComponentsNav } from "@/components/showcase/showcase-components-nav";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import { defaultComponentSlug } from "@/data/components/navigation";
import { cn } from "@/lib/cn";

export function ShowcaseSidebarNav() {
  const pathname = usePathname();
  const { copy } = useShowcaseLocale();

  const isComponentsRoute = pathname.startsWith("/components");
  const componentsHref = `/components/${defaultComponentSlug}`;
  const activeSlug =
    pathname.match(/^\/components\/([^/]+)/)?.[1] ?? defaultComponentSlug;

  const nav = [
    { href: componentsHref, label: copy.navComponents, key: "components" },
    { href: "/tokens", label: copy.navTokens, key: "tokens" },
  ] as const;

  return (
    <nav className="showcase-nav" aria-label="Showcase">
      {nav.map((item) => {
        const isComponents = item.key === "components";
        const isActive = isComponents
          ? isComponentsRoute
          : pathname.startsWith(item.href);
        return (
          <div key={item.key}>
            <Link
              href={item.href}
              className={cn(
                "showcase-nav__link",
                isActive && "showcase-nav__link--active",
              )}
            >
              {item.label}
            </Link>
            {isComponents && isComponentsRoute ? (
              <ShowcaseComponentsNav activeSlug={activeSlug} />
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}