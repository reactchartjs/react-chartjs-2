---
title: "Migration to v5"
description: "Migrate to react-chartjs-2 v5 for Chart.js v4: v5.0 is ESM only, and v5.1 supports CommonJS again."
sidebar:
  order: 2
---

## v5.0

Chart.js v4 and react-chartjs-2 v5 are [ESM-only packages](https://nodejs.org/api/esm.html). To use them in your project, it also should be ESM:

```json title="package.json"
{
  "type": "module"
}
```

## v5.1

Chart.js v4.1 and react-chartjs-2 v5.1 have restored the CommonJS support.
