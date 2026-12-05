---
title: "How to fix \"Property 'type' is missing\" error?"
description: "Fix the TypeScript error \"Property 'type' is missing\" in react-chartjs-2: pass type to <Chart>, or type the props of a wrapper without it."
sidebar:
  order: 11
head:
  - tag: title
    content: "How to fix \"Property 'type' is missing\" error?"
---

TypeScript reports this error when a chart component requires the `type` prop and does not get it:

```text wrap
Property 'type' is missing in type '{ data: ChartData<"line", (number | Point | null)[], unknown>; }' but required in type 'ChartProps<"line", (number | Point | null)[], unknown>'.
```

## The `<Chart>` component

The [`<Chart>`](/components/chart/) component draws a chart of any type, so it needs the `type` prop:

```tsx
<Chart type='line' data={data} />
```

Typed components, such as [`<Line>`](/components/line/), set the type themselves and have no `type` prop:

```tsx
<Line data={data} />
```

## Props of a wrapper component

`ChartProps` are the props of `<Chart>`, so `type` is required in them. A component that takes `ChartProps<'line'>` and renders `<Line>` passes this requirement on to the code that renders it:

```tsx
function SalesChart(props: ChartProps<'line'>) {
  return <Line {...props} />;
}

<SalesChart data={data} />; // Property 'type' is missing
```

Take the props of the typed component instead, with `ComponentProps` of React, or leave `type` out of `ChartProps`:

```tsx
import type { ComponentProps } from 'react';
import { Line, type ChartProps } from 'react-chartjs-2';

function SalesChart(props: ComponentProps<typeof Line>) {
  return <Line {...props} />;
}

function OrdersChart(props: Omit<ChartProps<'line'>, 'type'>) {
  return <Line {...props} />;
}
```

## react-chartjs-2 3.0.3 and older

In react-chartjs-2 3.0.3 and older, the typed components required `type` too, so `<Line data={data} />` failed with an error that ends with `but required in type 'Props'`. Version 3.0.4 fixed the types: update react-chartjs-2 and remove the `type` prop from typed components, which no longer accept it.

See also [How to use react-chartjs-2 with TypeScript?](/faq/typescript/).
