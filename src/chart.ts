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
  const optionsRef = useRef(options)
  const renderChart = () => {
    chartRef.current = new ChartJS(canvasRef.current!, {
      type,
      data: cloneData(data, datasetIdKey),
      options: options && {
        // ChartOptions is a plain object type: the copy keeps Chart.js from mutating the options of the user
        // oxlint-disable-next-line typescript/no-misused-spread
        ...options
      },
      plugins
    })
  }
  const destroyChart = () => {
    chartRef.current?.destroy()
    chartRef.current = null
  }

  useEffect(() => {
    if (!redraw && chartRef.current) {
      setOptions(chartRef.current, optionsRef.current, options)
    }

    optionsRef.current = options
  }, [redraw, options])

  useEffect(() => {
    if (!redraw && chartRef.current) {
      setLabels(chartRef.current.config.data, data)
    }
  }, [redraw, data.labels, data.xLabels, data.yLabels])

  useEffect(() => {
    if (!redraw && chartRef.current && data.datasets) {
      setDatasets(chartRef.current.config.data, data.datasets, datasetIdKey)
    }
  }, [redraw, data.datasets])

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    if (redraw) {
      reforwardRef(ref, null)
      destroyChart()
      renderChart()
      reforwardRef(ref, chartRef.current)
    } else {
      chartRef.current.update(updateMode)
    }
  }, [redraw, options, data.labels, data.xLabels, data.yLabels, data.datasets, updateMode])

  useEffect(() => {
    renderChart()

    return destroyChart
  }, [type])

  useEffect(() => {
    reforwardRef(ref, chartRef.current)

    return () => reforwardRef(ref, null)
    // An inline callback ref is a new function on every render, so one function after another is not a changed ref
  }, [type, typeof ref === 'function' || ref])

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
