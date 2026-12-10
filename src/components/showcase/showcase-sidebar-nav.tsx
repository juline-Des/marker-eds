"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { ShowcaseComponentsNav } from "@/components/showcase/showcase-components-nav";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import { defaultComponentSlug } from "@/data/components/navigation";
import { cn } from "@/lib/cn";

const COMPONENTS_HREF = `/components/${defaultComponentSlug}`;

export function ShowcaseSidebarNav() {
  const pathname = usePathname();
  const { copy } = useShowcaseLocale();

  const [componentsNavCollapse, setComponentsNavCollapse] = useState(0);
  const isComponentsRoute = pathname.startsWith("/components");
  const activeSlug =
    pathname.match(/^\/components\/([^/]+)/)?.[1] ?? defaultComponentSlug;

  const topNav = [
    { href: "/tokens", label: copy.navTokens, active: pathname.startsWith("/tokens") },
    {
      href: "/animations",
      label: copy.navAnimations,
      active: pathname.startsWith("/animations"),
    },
    {
      href: COMPONENTS_HREF,
      label: copy.navComponents,
      active: isComponentsRoute,
      key: "components" as const,
    },
    {
      href: "/patterns",
      label: copy.navPatterns,
      active: pathname.startsWith("/patterns"),
    },
    {
      href: "/workflows",
      label: copy.navWorkflows,
      active: pathname.startsWith("/workflows"),
    },
  ] as const;

  const onComponentsLinkClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!isComponentsRoute) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      setComponentsNavCollapse((n) => n + 1);
    },
    [isComponentsRoute],
  );

  return (
    <nav className="showcase-nav" aria-label="Showcase">
      {topNav.map((item) => (
        <div key={item.href}>
          <Link
            href={item.href}
            className={cn(
              "showcase-nav__link",
              item.active && "showcase-nav__link--active",
            )}
            onClick={
              "key" in item && item.key === "components"
                ? onComponentsLinkClick
                : undefined
            }
          >
            {item.label}
          </Link>
          {"key" in item && item.key === "components" && isComponentsRoute ? (
            <ShowcaseComponentsNav
              activeSlug={activeSlug}
              collapseSignal={componentsNavCollapse}
            />
          ) : null}
        </div>
      ))}
    </nav>
  );
}