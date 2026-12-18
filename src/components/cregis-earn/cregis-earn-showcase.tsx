"use client";

import { useCallback, useState } from "react";
import {
  CregisEarnPageSlot,
  type EarnTxRow,
} from "@/components/cregis-earn/cregis-earn-page-slot";
import {
  EarnTxDetailPopup,
  type EarnTxDetailData,
} from "@/components/cregis-earn/earn-tx-detail-popup";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

function toDetailData(row: EarnTxRow): EarnTxDetailData {
  return {
    title: row.type,
    amount: `${row.amount} ${row.coin}`,
    amountTone: row.amountTone,
    txId: row.txIdFull,
    orderId: row.orderIdFull,
    tripartiteId: row.tripartiteId,
  };
}

/** Layout@Cregis + Page Slot + 理财账户/详情弹窗交互（Figma `375:5916`）. */
export function CregisEarnShowcase() {
  const [detail, setDetail] = useState<EarnTxDetailData | null>(null);

  const openDetail = useCallback((row: EarnTxRow) => {
    setDetail(toDetailData(row));
  }, []);

  const closeDetail = useCallback(() => setDetail(null), []);

  return (
    <div className="relative h-full w-full min-h-0">
      <LayoutAtCregis>
        <CregisEarnPageSlot onOpenDetail={openDetail} />
      </LayoutAtCregis>
      {detail ? <EarnTxDetailPopup data={detail} onClose={closeDetail} /> : null}
    </div>
  );
}
