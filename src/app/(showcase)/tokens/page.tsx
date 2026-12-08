import type { Metadata } from "next";
import { TokensPage } from "@/components/tokens/tokens-page";

export const metadata: Metadata = {
  title: "Marker EDS · Tokens",
  description: "Marker System（Desktop）设计令牌浏览 — Color / Scale / Typography / Motion",
};

export default function TokensRoute() {
  return <TokensPage />;
}