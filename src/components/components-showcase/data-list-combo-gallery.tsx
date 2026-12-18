"use client";

import {
  ListL,
  type ListLAlign,
} from "@/components/eds/list-l";
import { ListOperation } from "@/components/eds/list-operation";
import { ListS, type ListSAlign } from "@/components/eds/list-s";
import { ListStatus } from "@/components/eds/list-status";
import "@/styles/eds-data-list-cells.css";

const LIST_L_VARIANTS: Array<{
  list: ListLAlign;
  icon: boolean;
  text: boolean;
  coin: boolean;
}> = [
  { list: "Lift", icon: true, text: true, coin: false },
  { list: "Right", icon: true, text: true, coin: false },
  { list: "Lift", icon: false, text: true, coin: false },
  { list: "Rignt", icon: false, text: true, coin: false },
  { list: "Lift", icon: true, text: false, coin: true },
  { list: "Lift", icon: false, text: false, coin: true },
  { list: "Lift", icon: true, text: false, coin: false },
  { list: "Lift", icon: false, text: false, coin: false },
  { list: "Rignt", icon: true, text: false, coin: true },
  { list: "Rignt", icon: false, text: false, coin: true },
  { list: "Rignt", icon: true, text: false, coin: false },
  { list: "Rignt", icon: false, text: false, coin: false },
];

const LIST_S_VARIANTS: Array<{
  list: ListSAlign;
  coin: boolean;
  icon: boolean;
}> = [
  { list: "Left", coin: true, icon: false },
  { list: "Center", coin: true, icon: false },
  { list: "Rignt", coin: true, icon: false },
  { list: "Left", coin: false, icon: true },
  { list: "Center", coin: false, icon: true },
  { list: "Rignt", coin: false, icon: true },
  { list: "Left", coin: false, icon: false },
  { list: "Center", coin: false, icon: false },
  { list: "Rignt", coin: false, icon: false },
];

function Frame({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="eds-data-list-combo-gallery__frame" data-name={name}>
      <p className="eds-data-list-combo-gallery__label">{name}</p>
      <div className="eds-data-list-combo-gallery__stack">{children}</div>
    </div>
  );
}

/** CE Combo 画廊 — 对照 Figma `367:12673` List=L / S / Status / Operation。 */
export function DataListComboGallery() {
  return (
    <div
      className="eds-data-list-combo-gallery"
      data-name="Combo"
      data-figma-ref="367:12673"
    >
      <Frame name="List=L">
        {LIST_L_VARIANTS.map((v) => (
          <ListL
            key={`${v.list}-${v.icon}-${v.text}-${v.coin}`}
            list={v.list}
            icon={v.icon}
            text={v.text}
            coin={v.coin}
          />
        ))}
      </Frame>

      <Frame name="List=S">
        {LIST_S_VARIANTS.map((v) => (
          <ListS
            key={`${v.list}-${v.coin}-${v.icon}`}
            list={v.list}
            coin={v.coin}
            icon={v.icon}
          />
        ))}
      </Frame>

      <Frame name="List=Status">
        <ListStatus list="Large" />
        <ListStatus list="Small" />
      </Frame>

      <Frame name="List=Operation">
        <ListOperation list="Large" number="More" />
        <ListOperation list="Small" number="More" />
        <ListOperation list="Large" number="1" />
        <ListOperation list="Small" number="1" />
      </Frame>
    </div>
  );
}
