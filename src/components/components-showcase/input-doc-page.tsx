"use client";

import { useCallback } from "react";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import { ComponentDocLayout } from "@/components/components-showcase/component-doc-layout";
import {
  customizeControls,
  customizeDefaults,
  eventRows,
  INPUT_MARKER_IMPORT,
  INPUT_PAGE_LEAD,
  propRows,
  slotRows,
} from "./input-doc-data";
import { InputPresetAttrsPreview } from "./input-preset-attrs-preview";

export function InputDocPage() {
  const resetHero = useCallback(() => {
    /* Preset preview is static; Refresh resets customize panel only. */
  }, []);

  return (
    <ComponentsDocLayout
      title="EgInput"
      lead={INPUT_PAGE_LEAD}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="EgInput"
        importCode={INPUT_MARKER_IMPORT}
        customizeControls={customizeControls}
        customizeDefaults={customizeDefaults}
        propRows={propRows}
        eventRows={eventRows}
        slotRows={slotRows}
        propsSectionId="input-props"
        compactPreview
        docClassName="component-doc--input-preset-preview"
        onResetPreview={resetHero}
        snippetOmitKeys={["interaction", "fixedWidth", "overflowFeedback"]}
        customizeGridClassName="component-doc__customize-grid--cols-5"
        previewHostClassName="flex w-full items-center justify-center px-2"
        renderPreview={() => <InputPresetAttrsPreview />}
      />
    </ComponentsDocLayout>
  );
}