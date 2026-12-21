"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CregisEarnPageSlot,
  EARN_TX_ROWS,
  earnTxDetailFields,
  type EarnTxRow,
} from "@/components/cregis-earn/cregis-earn-page-slot";
import {
  EarnTxDetailPopup,
  type EarnTxDetailData,
} from "@/components/cregis-earn/earn-tx-detail-popup";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

const DETAIL_PARAM = "detail";

function toDetailData(row: EarnTxRow): EarnTxDetailData {
  return {
    title: row.type,
    amount: `${row.amount} ${row.coin}`,
    amountTone: row.amountTone,
    fields: earnTxDetailFields(row),
    showEdsLink: row.type === "持仓收益",
  };
}

function detailFromUrl(): EarnTxDetailData | null {
  if (typeof window === "undefined") return null;
  const id = new URL(window.location.href).searchParams.get(DETAIL_PARAM);
  if (!id) return null;
  const row = EARN_TX_ROWS.find((item) => item.txIdFull === id);
  return row ? toDetailData(row) : null;
}

function writeDetailUrl(txIdFull: string | null) {
  const url = new URL(window.location.href);
  if (txIdFull) url.searchParams.set(DETAIL_PARAM, txIdFull);
  else url.searchParams.delete(DETAIL_PARAM);
  window.history.pushState({ earnDetail: txIdFull }, "", url);
}

/**
 * Layout@Cregis + Page Slot + 下一级「理财账户/详情」（Figma `375:5916`）。
 * 点击「详情」进入下一级；关闭 / 浏览器后退返回列表。
 */
export function CregisEarnShowcase() {
  const [detail, setDetail] = useState<EarnTxDetailData | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setDetail(detailFromUrl());
    const onPopState = () => setDetail(detailFromUrl());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openDetail = useCallback((row: EarnTxRow) => {
    setDetail(toDetailData(row));
    writeDetailUrl(row.txIdFull);
  }, []);

  const closeDetail = useCallback(() => {
    setDetail(null);
    writeDetailUrl(null);
  }, []);

  return (
    <div
      className="relative h-full w-full min-h-0"
      data-earn-level={detail ? "理财账户/详情" : "理财账户"}
    >
      <LayoutAtCregis>
        <CregisEarnPageSlot onOpenDetail={openDetail} page={page} onPageChange={setPage} />
      </LayoutAtCregis>
      {detail ? <EarnTxDetailPopup data={detail} onClose={closeDetail} /> : null}
    </div>
  );
}
