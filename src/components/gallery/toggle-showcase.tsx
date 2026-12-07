"use client";

import { useState } from "react";
import { Switch } from "@/components/eds/toggle";
import { Text } from "@/components/eds/typography";

export function ToggleShowcase() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <Switch checked={on} onCheckedChange={setOn} aria-label="通知开关" />
      <Text variant="body-sm" muted>
        {on ? "已开启" : "已关闭"}
      </Text>
    </div>
  );
}