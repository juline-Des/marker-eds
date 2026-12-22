"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CregisEarnPageSlot,
  EARN_TX_ROWS,
  earnTxDetailFields,
  type EarnTxRow,
} from "@/components/cregis-earn/cregis-earn-page-slot";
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
  if (next.section === "理财产品") url.searchParams.set(SECTION_PARAM, "products");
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
 * 二级菜单原地高亮，不置顶。
 */
export function CregisEarnShowcase() {
  const [section, setSection] = useState<EarnMenuLabel>("理财账户");
  const [detail, setDetail] = useState<EarnTxDetailData | null>(null);
  const [page, setPage] = useState(1);
  const [productPage, setProductPage] = useState(1);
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
    if (label !== "理财账户" && label !== "理财产品") return;
    setSection(label);
    setDetail(null);
    setProductId(null);
    if (label === "理财产品") setProductPage(1);
    else setPage(1);
    writeEarnUrl({ section: label, detailId: null, productId: null });
  }, []);

  return (
    <div
      className="relative h-full w-full min-h-0"
      data-earn-level={
        section === "理财产品"
          ? productId
            ? "理财产品/详情"
            : "理财产品"
          : detail
            ? "理财账户/详情"
            : "理财账户"
      }
    >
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
        ) : (
          <CregisEarnPageSlot onOpenDetail={openDetail} page={page} onPageChange={setPage} />
        )}
      </LayoutAtCregis>
      {detail ? <EarnTxDetailPopup data={detail} onClose={closeDetail} /> : null}
    </div>
  );
}
