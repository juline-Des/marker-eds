"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CregisEarnPageSlot,
  EARN_TX_ROWS,
  earnTxDetailFields,
  type EarnTxRow,
} from "@/components/cregis-earn/cregis-earn-page-slot";
import { EarnHoldingsPageSlot } from "@/components/cregis-earn/earn-holdings-page-slot";
import { EarnPayoutPageSlot } from "@/components/cregis-earn/earn-payout-page-slot";
import { EarnProductDetailPageSlot } from "@/components/cregis-earn/earn-product-detail-page-slot";
import {
  EarnProductsPageSlot,
  type EarnProduct,
} from "@/components/cregis-earn/earn-products-page-slot";
import {
  EarnTxDetailPopup,
  type EarnTxDetailData,
} from "@/components/cregis-earn/earn-tx-detail-popup";
import type { EarnMenuLabel } from "@/components/cregis-earn/module-menu-earn";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

const DETAIL_PARAM = "detail";
const SECTION_PARAM = "section";
const PRODUCT_PARAM = "product";

const SECTION_QUERY: Record<EarnMenuLabel, string | null> = {
  理财账户: null,
  理财产品: "products",
  当前持仓: "holdings",
  回款地址: "payout",
};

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
  const section = new URL(window.location.href).searchParams.get(SECTION_PARAM);
  if (section === "products") return "理财产品";
  if (section === "holdings") return "当前持仓";
  if (section === "payout") return "回款地址";
  return "理财账户";
}

function productFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URL(window.location.href).searchParams;
  if (params.get(SECTION_PARAM) !== "products") return null;
  return params.get(PRODUCT_PARAM);
}

function writeEarnUrl(next: {
  section: EarnMenuLabel;
  detailId: string | null;
  productId: string | null;
}) {
  const url = new URL(window.location.href);
  const sectionQuery = SECTION_QUERY[next.section];
  if (sectionQuery) url.searchParams.set(SECTION_PARAM, sectionQuery);
  else url.searchParams.delete(SECTION_PARAM);
  if (next.detailId) url.searchParams.set(DETAIL_PARAM, next.detailId);
  else url.searchParams.delete(DETAIL_PARAM);
  if (next.section === "理财产品" && next.productId) {
    url.searchParams.set(PRODUCT_PARAM, next.productId);
  } else {
    url.searchParams.delete(PRODUCT_PARAM);
  }
  window.history.pushState(
    {
      earnSection: next.section,
      earnDetail: next.detailId,
      earnProduct: next.productId,
    },
    "",
    url,
  );
}

/**
 * Layout@Cregis + Page Slot.
 * 理财账户：交易列表 + 详情下一级（`?detail=`）。
 * 理财产品：Figma `375:1040` 产品卡片（`?section=products`）。
 * 理财产品详情：设计截图（`?section=products&product=`），内容在 Page Slot。
 * 当前持仓：`?section=holdings`。
 * 回款地址：`?section=payout`。列表样式复用交易记录。
 * 二级菜单原地高亮，不置顶。
 */
export function CregisEarnShowcase() {
  const [section, setSection] = useState<EarnMenuLabel>("理财账户");
  const [detail, setDetail] = useState<EarnTxDetailData | null>(null);
  const [page, setPage] = useState(1);
  const [productPage, setProductPage] = useState(1);
  const [holdingsPage, setHoldingsPage] = useState(1);
  const [payoutPage, setPayoutPage] = useState(1);
  const [productId, setProductId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const nextSection = sectionFromUrl();
      setSection(nextSection);
      setDetail(nextSection === "理财账户" ? detailFromUrl() : null);
      setProductId(nextSection === "理财产品" ? productFromUrl() : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openDetail = useCallback((row: EarnTxRow) => {
    setDetail(toDetailData(row));
    writeEarnUrl({ section: "理财账户", detailId: row.txIdFull, productId: null });
  }, []);

  const closeDetail = useCallback(() => {
    setDetail(null);
    writeEarnUrl({ section: "理财账户", detailId: null, productId: null });
  }, []);

  const openProduct = useCallback((product: EarnProduct) => {
    setProductId(product.id);
    writeEarnUrl({
      section: "理财产品",
      detailId: null,
      productId: product.id,
    });
  }, []);

  const closeProduct = useCallback(() => {
    setProductId(null);
    writeEarnUrl({ section: "理财产品", detailId: null, productId: null });
  }, []);

  const selectMenu = useCallback((label: EarnMenuLabel) => {
    setSection(label);
    setDetail(null);
    setProductId(null);
    if (label === "理财产品") setProductPage(1);
    else if (label === "当前持仓") setHoldingsPage(1);
    else if (label === "回款地址") setPayoutPage(1);
    else setPage(1);
    writeEarnUrl({ section: label, detailId: null, productId: null });
  }, []);

  const earnLevel =
    section === "理财产品"
      ? productId
        ? "理财产品/详情"
        : "理财产品"
      : section === "理财账户"
        ? detail
          ? "理财账户/详情"
          : "理财账户"
        : section;

  return (
    <div className="relative h-full w-full min-h-0" data-earn-level={earnLevel}>
      <LayoutAtCregis menuActive={section} onMenuSelect={selectMenu}>
        {section === "理财产品" ? (
          productId ? (
            <EarnProductDetailPageSlot onBack={closeProduct} />
          ) : (
            <EarnProductsPageSlot
              page={productPage}
              onPageChange={setProductPage}
              onSubscribe={openProduct}
            />
          )
        ) : section === "当前持仓" ? (
          <EarnHoldingsPageSlot page={holdingsPage} onPageChange={setHoldingsPage} />
        ) : section === "回款地址" ? (
          <EarnPayoutPageSlot page={payoutPage} onPageChange={setPayoutPage} />
        ) : (
          <CregisEarnPageSlot onOpenDetail={openDetail} page={page} onPageChange={setPage} />
        )}
      </LayoutAtCregis>
      {detail ? <EarnTxDetailPopup data={detail} onClose={closeDetail} /> : null}
    </div>
  );
}
