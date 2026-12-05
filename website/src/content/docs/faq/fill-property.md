---
title: "Why is a background fill not working?"
description: "Fix a background fill that does not show in a react-chartjs-2 chart: register the Filler plugin of Chart.js."
sidebar:
  order: 6
---

As you can see in [migration to v4 guide](/docs/migration-to-v4#tree-shaking):

> v4 of this library, [just like Chart.js v3](https://www.chartjs.org/docs/latest/getting-started/v3-migration.html#setup-and-installation), is tree-shakable. It means that you need to import and register the controllers, elements, scales, and plugins you want to use.
>
> For a list of all the available items to import, see [Chart.js docs](https://www.chartjs.org/docs/latest/getting-started/integration.html#bundlers-webpack-rollup-etc).

So to enable background filling, you should register `Filler` component:

```js
import { Filler } from "chart.js";

ChartJS.register(Filler);
```
