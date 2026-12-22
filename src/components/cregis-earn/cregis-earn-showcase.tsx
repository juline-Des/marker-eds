"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CregisEarnPageSlot,
  EARN_TX_ROWS,
  earnTxDetailFields,
  type EarnTxRow,
} from "@/components/cregis-earn/cregis-earn-page-slot";
import { EarnProductsPageSlot } from "@/components/cregis-earn/earn-products-page-slot";
import {
  EarnTxDetailPopup,
  type EarnTxDetailData,
} from "@/components/cregis-earn/earn-tx-detail-popup";
import type { EarnMenuLabel } from "@/components/cregis-earn/module-menu-earn";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

const DETAIL_PARAM = "detail";
const SECTION_PARAM = "section";

function toDetailData(row: EarnTxRow): EarnTxDetailData {
  return {
    title: row.type,
    amount: `${row.amount} ${row.coin}`,
    amountTone: row.amountTone,
    fields: earnTxDetailFields(row),
  };
}

function detailFromUrl(): EarnTxDetailData | null {
  if (typeof window === "undefined") return null;
  const id = new URL(window.location.href).searchParams.get(DETAIL_PARAM);
  if (!id) return null;
  const row = EARN_TX_ROWS.find((item) => item.txIdFull === id);
  return row ? toDetailData(row) : null;
}

function sectionFromUrl(): EarnMenuLabel {
  if (typeof window === "undefined") return "理财账户";
  return new URL(window.location.href).searchParams.get(SECTION_PARAM) === "products"
    ? "理财产品"
    : "理财账户";
}

function writeEarnUrl(next: { section: EarnMenuLabel; detailId: string | null }) {
  const url = new URL(window.location.href);
  if (next.section === "理财产品") url.searchParams.set(SECTION_PARAM, "products");
  else url.searchParams.delete(SECTION_PARAM);
  if (next.detailId) url.searchParams.set(DETAIL_PARAM, next.detailId);
  else url.searchParams.delete(DETAIL_PARAM);
  window.history.pushState({ earnSection: next.section, earnDetail: next.detailId }, "", url);
}

/**
 * Layout@Cregis + Page Slot.
 * 理财账户：交易列表 + 详情下一级（`?detail=`）。
 * 理财产品：Figma `375:1040` 产品卡片（`?section=products`）。
 * 二级菜单原地高亮，不置顶。
 */
export function CregisEarnShowcase() {
  const [section, setSection] = useState<EarnMenuLabel>("理财账户");
  const [detail, setDetail] = useState<EarnTxDetailData | null>(null);
  const [page, setPage] = useState(1);
  const [productPage, setProductPage] = useState(1);

  useEffect(() => {
    const sync = () => {
      const nextSection = sectionFromUrl();
      setSection(nextSection);
      setDetail(nextSection === "理财账户" ? detailFromUrl() : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openDetail = useCallback((row: EarnTxRow) => {
    setDetail(toDetailData(row));
    writeEarnUrl({ section: "理财账户", detailId: row.txIdFull });
  }, []);

  const closeDetail = useCallback(() => {
    setDetail(null);
    writeEarnUrl({ section: "理财账户", detailId: null });
  }, []);

  const selectMenu = useCallback((label: EarnMenuLabel) => {
    if (label !== "理财账户" && label !== "理财产品") return;
    setSection(label);
    setDetail(null);
    if (label === "理财产品") setProductPage(1);
    else setPage(1);
    writeEarnUrl({ section: label, detailId: null });
  }, []);

  return (
    <div
      className="relative h-full w-full min-h-0"
      data-earn-level={
        section === "理财产品"
          ? "理财产品"
          : detail
            ? "理财账户/详情"
            : "理财账户"
      }
    >
      <LayoutAtCregis
        menuActive={section}
        onMenuSelect={selectMenu}
        frameHeight={section === "理财账户" ? 1064 : 800}
      >
        {section === "理财产品" ? (
          <EarnProductsPageSlot page={productPage} onPageChange={setProductPage} />
        ) : (
          <CregisEarnPageSlot onOpenDetail={openDetail} page={page} onPageChange={setPage} />
        )}
      </LayoutAtCregis>
      {detail ? <EarnTxDetailPopup data={detail} onClose={closeDetail} /> : null}
    </div>
  );
}
