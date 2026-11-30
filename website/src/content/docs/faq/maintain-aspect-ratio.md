---
title: "Why doesn't the chart maintain its width/height?"
description: "Make a react-chartjs-2 chart keep a custom width and height by setting the maintainAspectRatio option to false."
prev: FAQ
---

In order for Chart.js to obey the custom size you need to set `maintainAspectRatio` to `false`:

```tsx
<Bar
  data={data}
  width={100}
  height={50}
  options={{ maintainAspectRatio: false }}
/>
```
