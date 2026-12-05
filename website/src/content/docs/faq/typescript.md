---
title: "How to use react-chartjs-2 with TypeScript?"
description: "Type the data and options of react-chartjs-2 charts with ChartData and ChartOptions, and the options of a custom plugin with PluginOptionsByType."
sidebar:
  order: 9
head:
  - tag: title
    content: "How to use react-chartjs-2 with TypeScript?"
---

TypeScript has extremely robust type inference capabilities and most of the time
we can enjoy type safety and autocompletion without having to do any extra work.

But occasionally types need to be set explicitly. They can be imported from `Chart.js`:

```typescript
import type { ChartData, ChartOptions } from 'chart.js';
```

...and then used with `options` and `data` props:

```typescript
interface LineProps {
  options: ChartOptions<'line'>;
  data: ChartData<'line'>;
}
```

The generic type being passed is a `ChartType` that can be one of the following values:
`'bar'`, `'line'`, `'scatter'`, `'bubble'`, `'pie'`, `'doughnut'`, `'polarArea'` or `'radar'`.

To type all the props of a typed component, such as `<Line>`, use `ComponentProps<typeof Line>`. `ChartProps` are the props of `<Chart>` and require `type`, as [How to fix "Property 'type' is missing" error?](/faq/type-missing/) explains.

## Options of a custom plugin

Chart.js types `options.plugins` with the `PluginOptionsByType` interface. TypeScript rejects the options of a plugin that the interface does not list, such as `options.plugins.centerText`, with the error "Object literal may only specify known properties".

Add the options of the plugin to the interface with module augmentation, in any module or `.d.ts` file of the project. Then `options.plugins.centerText` type-checks in every chart:

```typescript
import type { ChartType } from 'chart.js';

declare module 'chart.js' {
  interface PluginOptionsByType<TType extends ChartType> {
    centerText?: {
      text?: string;
    };
  }
}
```

The second type parameter of `Plugin` types the options that the hooks of the plugin get:

```typescript
import type { Plugin } from 'chart.js';

const centerText: Plugin<'doughnut', { text?: string }> = {
  id: 'centerText',
  afterDraw(chart, args, options) {
    // options.text is a string or undefined
  }
};
```

The whole plugin is in [Why doesn't the chart use new plugins?](/faq/plugins/), and the typings of plugins are in [the Chart.js documentation](https://www.chartjs.org/docs/latest/developers/plugins.html#typescript-typings).

Plugins that ship their own types, such as chartjs-plugin-annotation, extend `PluginOptionsByType` themselves: importing the plugin is enough, as in the [annotations example](/examples/annotations/).
