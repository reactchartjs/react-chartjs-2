---
title: "How to access the Chart.js instance?"
description: "Get the Chart.js instance behind a react-chartjs-2 component with a ref, to call Chart.js methods on it."
sidebar:
  order: 2
---

The Chart.js instance can be accessed by placing a ref to the element as:

```tsx
function App() {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = chartRef.current;

    if (chart) {
      console.log('ChartJS', chart);
    }
  }, []);

  return <Chart ref={chartRef} type='line' data={chartData} />;
}
```

[See sandbox with working example](/examples/chart-ref).

The [custom legend](/examples/custom-legend/) example calls methods of the instance to hide and show slices.
