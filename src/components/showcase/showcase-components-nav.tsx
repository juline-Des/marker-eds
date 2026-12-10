"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import { buildComponentsSidebarSections } from "@/data/components/sidebar";
import {
  findCatalogFamilySlug,
  findSectionIdForSlug,
} from "@/data/components/navigation";
import { cn } from "@/lib/cn";

export function ShowcaseComponentsNav({
  activeSlug,
  collapseSignal,
}: {
  activeSlug: string;
  collapseSignal?: number;
}) {
  const { locale } = useShowcaseLocale();
  const sections = useMemo(
    () => buildComponentsSidebarSections(locale),
    [locale],
  );
  const activeSectionId = findSectionIdForSlug(activeSlug);
  const activeFamilySlug = findCatalogFamilySlug(activeSlug);

  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (!activeSectionId) return;
    setExpanded((prev) => {
      if (prev.has(activeSectionId)) return prev;
      const next = new Set(prev);
      next.add(activeSectionId);
      return next;
    });
  }, [activeSectionId]);

  useEffect(() => {
    if (collapseSignal === undefined || collapseSignal === 0) return;
    setExpanded(new Set());
  }, [collapseSignal]);

  const toggleSection = useCallback((sectionId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  }, []);

  return (
    <div className="showcase-nav__subtree" aria-label="Components catalog">
      {sections.map((section) => {
        const isOpen = expanded.has(section.id);
        return (
          <div key={section.id} className="showcase-nav__subgroup">
            <button
              type="button"
              className={cn(
                "showcase-nav__subtoggle",
                activeSectionId === section.id && "showcase-nav__subtoggle--active",
              )}
              aria-expanded={isOpen}
              onClick={() => toggleSection(section.id)}
            >
              <span
                className={cn(
                  "showcase-nav__subchevron",
                  isOpen && "showcase-nav__subchevron--expanded",
                )}
                aria-hidden
              />
              <span className="showcase-nav__sub-label">{section.label}</span>
            </button>

            {isOpen ? (
              <div className="showcase-nav__subpanel">
                {section.groups?.map((group) => (
                  <div key={group.id} className="showcase-nav__sub-organ-group">
                    <span className="showcase-nav__sub-group-label">
                      {group.label}
                    </span>
                    {group.families.map((family) => (
                      <Link
                        key={family.id}
                        href={family.href}
                        className={cn(
                          "showcase-nav__sublink",
                          activeFamilySlug === family.id &&
                            "showcase-nav__sublink--active",
                        )}
                      >
                        {family.label}
                      </Link>
                    ))}
                  </div>
                ))}

                {section.families?.map((family) => (
                  <Link
                    key={family.id}
                    href={family.href}
                    className={cn(
                      "showcase-nav__sublink",
                      activeFamilySlug === family.id &&
                        "showcase-nav__sublink--active",
                    )}
                  >
                    {family.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}