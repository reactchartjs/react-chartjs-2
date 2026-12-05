---
title: "How to fix \"... is not a registered scale\" error?"
description: "Fix the \"... is not a registered scale\" error of Chart.js: register the scales your chart uses, such as CategoryScale."
sidebar:
  order: 8
head:
  - tag: title
    content: "How to fix \"... is not a registered scale\" error?"
---

As you can see in [migration to v4 guide](/docs/migration-to-v4#tree-shaking):

> v4 of this library, [just like Chart.js v3](https://www.chartjs.org/docs/latest/getting-started/v3-migration.html#setup-and-installation), is tree-shakable. It means that you need to import and register the controllers, elements, scales, and plugins you want to use.
>
> For a list of all the available items to import, see [Chart.js docs](https://www.chartjs.org/docs/latest/getting-started/integration.html#bundlers-webpack-rollup-etc).

So you should register missed components. For example, if you have `Uncaught Error: "category" is not a registered scale.` error, you should register `CategoryScale`:

```js
import { CategoryScale, Chart } from "chart.js";

Chart.register(CategoryScale);
```

Besides `TimeScale`, the `time` scale needs a date adapter, as the [time scale example](/examples/time-scale/) shows.

In the App Router of Next.js, the error appears in the browser when a Server Component registers Chart.js: the registration runs only on the server. Register Chart.js in the client component of the chart, as [Using with Next.js](/docs/nextjs/#register-chartjs-in-the-client-component) shows.
