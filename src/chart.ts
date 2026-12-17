import type {
  ChartType,
  DefaultDataPoint
} from 'chart.js'
import {
  createElement,
  useEffect,
  useRef,
  forwardRef
} from 'react'
import { Chart as ChartJS } from 'chart.js'
import type {
  ForwardedRef,
  ChartProps,
  BaseChartComponent
} from './types.js'
import {
  reforwardRef,
  cloneData,
  setOptions,
  setLabels,
  setDatasets
} from './utils.js'

function ChartComponent<
  TType extends ChartType = ChartType,
  TData = DefaultDataPoint<TType>,
  TLabel = unknown
>(
  props: ChartProps<TType, TData, TLabel>,
  ref: ForwardedRef<ChartJS<TType, TData, TLabel>>
) {
  const {
    height = 150,
    width = 300,
    redraw = false,
    datasetIdKey,
    type,
    data,
    options,
    plugins = [],
    fallbackContent,
    updateMode,
    ...canvasProps
  } = props
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<ChartJS<TType, TData, TLabel> | null>(null)
  const renderChart = () => {
    if (!canvasRef.current) {
      return
    }

    chartRef.current = new ChartJS(canvasRef.current, {
      type,
      data: cloneData(data, datasetIdKey),
      options: options && {
        // ChartOptions is a plain object type: the copy keeps Chart.js from mutating the options of the user
        // oxlint-disable-next-line typescript/no-misused-spread
        ...options
      },
      plugins
    })

    reforwardRef(ref, chartRef.current)
  }
  const destroyChart = () => {
    if (chartRef.current) {
      chartRef.current.destroy()
      chartRef.current = null
    }
  }
  // Props can change again while the canvas is waiting for a new chart.
  const renderRef = useRef(renderChart)

  useEffect(() => {
    renderRef.current = renderChart
  })

  const redrawChart = () => {
    if (chartRef.current) {
      reforwardRef(ref, null)
      destroyChart()
      setTimeout(() => renderRef.current())
    }
  }

  useEffect(() => {
    if (!redraw && chartRef.current && options) {
      setOptions(chartRef.current, options)
    }
  }, [redraw, options])

  useEffect(() => {
    if (!redraw && chartRef.current) {
      setLabels(chartRef.current.config.data, data.labels)
    }
  }, [redraw, data.labels])

  useEffect(() => {
    if (!redraw && chartRef.current && data.datasets) {
      setDatasets(chartRef.current.config.data, data.datasets, datasetIdKey)
    }
  }, [redraw, data.datasets])

  useEffect(() => {
    if (redraw) {
      redrawChart()
    } else {
      chartRef.current?.update(updateMode)
    }
  }, [redraw, options, data.labels, data.datasets, updateMode])

  useEffect(redrawChart, [type])

  useEffect(() => {
    if (chartRef.current) {
      reforwardRef(ref, chartRef.current)
    }

    return () => reforwardRef(ref, null)
    // An inline callback ref is a new function on every render, so one function after another is not a changed ref
  }, [typeof ref === 'function' || ref])

  useEffect(() => {
    renderChart()

    return destroyChart
  }, [])

  // createElement instead of JSX: strict ES module resolution, as in Node.js and webpack 5,
  // cannot find `react/jsx-runtime` in React 16 and 17, which have no `exports` field (#1319)
  return createElement(
    'canvas',
    {
      ref: canvasRef,
      role: 'img',
      height,
      width,
      ...canvasProps
    },
    fallbackContent
  )
}

export const Chart = /* @__PURE__ */ forwardRef(ChartComponent) as BaseChartComponent
