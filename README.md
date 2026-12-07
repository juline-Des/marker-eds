# Marker EDS 组件库

React 实现你的 Figma 设计稿 [**Marker System（Desktop）**](https://www.figma.com/design/mus0EYqhAdkrRaP9BpTv34/)：包含 `eds.desktop` 设计令牌（Cregis / UDun、浅/深色）以及首批 Molecules 组件。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3847](http://localhost:3847)。站点内可切换品牌主题与明暗模式，并对照 Figma 页面代号（AA 颜色、BB 按钮等）。

## 包结构

| 路径 | 说明 |
|------|------|
| `src/styles/eds-tokens.css` | Primitive 与语义 CSS 变量 |
| `src/components/eds/` | 可复用组件（`Button`、`Input`、`Tag`、`Switch` …） |
| `src/components/gallery/` | 文档展示页 |

## 组件 API 示例

```tsx
import { Button, Input, ThemeProvider } from "@/components/eds";

<ThemeProvider>
  <Button tone="brand" variant="solid" size="md">
    确认
  </Button>
  <Input placeholder="搜索" type="search" state="active" clearable />
</ThemeProvider>
```

## 与 Figma 的对应关系

- **Button（node 35-2540）**：`tone` = Brand / Subtle / Danger；`variant` = solid \| outline \| text；`size` = lg \| md \| sm \| xs
- **Input · BA**：`state` = default \| active \| done；尺寸 lg / md / sm
- **Tag · BE**：`style` + `intent` 组合
- **字体**：Figma 为 EDS Text；仓库使用 PingFang SC / Source Han Sans SC 作为本地回退

## 说明

Figma 中部分页面仍标记为进行中（🕒 / ⚠️）。若你开放 Dev Mode 或导出变量 JSON，可进一步对齐 padding、hover 色精确值与 Organisms（NavBar、Data Table 等）。