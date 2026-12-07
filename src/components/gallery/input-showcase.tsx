"use client";

import { useState } from "react";
import { Input, Textarea } from "@/components/eds/input";
import { DemoCard } from "@/components/gallery/doc-shell";

export function InputShowcase() {
  const [value, setValue] = useState("正在输入…");

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <DemoCard title="尺寸与状态">
        <div className="space-y-4">
          <Input size="lg" placeholder="Large · Default" />
          <Input size="md" placeholder="Medium · Default" />
          <Input size="sm" placeholder="Small · Default" />
          <Input
            size="md"
            state="active"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            clearable
            onClear={() => setValue("")}
          />
          <Input size="md" state="done" defaultValue="已完成内容" readOnly />
          <Input size="md" placeholder="Disabled" disabled />
        </div>
      </DemoCard>
      <DemoCard title="搜索与多行">
        <div className="space-y-4">
          <Input type="search" placeholder="搜索" />
          <Textarea placeholder="Textarea · 备注说明" />
        </div>
      </DemoCard>
    </div>
  );
}