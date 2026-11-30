import type {
  Meta,
  StoryObj
} from '@storybook/react-vite'
import {
  type MouseEvent,
  useRef,
  useState,
  useEffect,
  useReducer,
  useMemo
} from 'react'
import { action } from 'storybook/actions'
import 'chart.js/auto'
import {
  type InteractionItem,
  Chart as ChartJS
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import annotationPlugin from 'chartjs-plugin-annotation'
import zoomPlugin from 'chartjs-plugin-zoom'
import {
  Chart,
  getDatasetAtEvent,
  getElementAtEvent,
  getElementsAtEvent
} from '../src/index.js'
import * as multitypeChart from '../sandboxes/chart/multitype/App.js'
import * as eventsChart from '../sandboxes/chart/events/App.js'
import * as data from './Chart.data.js'

ChartJS.register(annotationPlugin, zoomPlugin)

const meta = {
  title: 'Components/Chart',
  component: Chart,
  args: {
    width: 500,
    height: 400
  }
} satisfies Meta<typeof Chart>

export default meta

type Story = StoryObj<typeof meta>

export const MultiType: Story = {
  args: {
    type: 'bar',
    data: multitypeChart.data
  }
}

export const Dynamic: Story = {
  args: {
    type: 'bar',
    data: data.getDynamicData(),
    options: data.dynamicOptions
  },
  render: function Render(args) {
    const [dynamicData, setDynamicData] = useState(data.getDynamicData)

    useEffect(() => {
      const interval = setInterval(
        () => setDynamicData(data.getDynamicData()),
        3000
      )

      return () => clearInterval(interval)
    }, [])

    return (
      <Chart
        {...args}
        data={dynamicData}
      />
    )
  }
}

const onDatasetClick = action('dataset clicked')
const onElementClick = action('element clicked')
const onElementsClick = action('elements clicked')

export const ClickEvents: Story = {
  args: {
    type: 'bar',
    options: eventsChart.options,
    data: eventsChart.data
  },
  render: function Render(args) {
    const { data } = args
    const chartRef = useRef<ChartJS>(null)
    const datasetAtEvent = (dataset: InteractionItem[]) => {
      if (!dataset.length) {
        return
      }

      const { datasetIndex } = dataset[0]

      onDatasetClick(data.datasets[datasetIndex].label)
    }
    const elementAtEvent = (element: InteractionItem[]) => {
      if (!element.length) {
        return
      }

      const { datasetIndex, index } = element[0]

      onElementClick(
        data.labels?.[index],
        (data.datasets[datasetIndex].data as unknown[])[index]
      )
    }
    const elementsAtEvent = (elements: InteractionItem[]) => {
      if (!elements.length) {
        return
      }

      onElementsClick(elements)
    }
    const onClick = (event: MouseEvent<HTMLCanvasElement>) => {
      const { current: chart } = chartRef

      if (!chart) {
        return
      }

      datasetAtEvent(getDatasetAtEvent(chart, event))
      elementAtEvent(getElementAtEvent(chart, event))
      elementsAtEvent(getElementsAtEvent(chart, event))
    }

    return (
      <Chart
        {...args}
        ref={chartRef}
        onClick={onClick}
      />
    )
  }
}

export const Redraw: Story = {
  args: {
    type: 'bar',
    data: multitypeChart.data,
    redraw: true
  }
}

export const SameDataToggle: Story = {
  args: {
    type: 'bar',
    data: data.sameData1
  },
  render: function Render(args) {
    const [currentData, toggleData] = useReducer(
      prevState => (prevState === data.sameData1 ? data.sameData2 : data.sameData1),
      data.sameData1
    )

    return (
      <Chart
        {...args}
        data={currentData}
        onClick={toggleData}
      />
    )
  }
}

export const Decimation: Story = {
  args: {
    type: 'line',
    // 100 000 points are generated when the story renders, not when the stories load
    data: {
      datasets: []
    },
    options: data.decimationOptions
  },
  render: function Render(args) {
    const [currentData, toggleData] = useReducer(
      data.getDecimationData,
      undefined,
      data.getDecimationData
    )

    return (
      <Chart
        {...args}
        data={currentData}
        onClick={toggleData}
      />
    )
  }
}

export const DynamicOptions: Story = {
  args: {
    type: 'bar',
    data: multitypeChart.data
  },
  render: function Render(args) {
    const [yMax, setYMax] = useState(100)
    const options = useMemo(
      () => ({
        plugins: {
          annotation: {
            annotations: {
              box1: {
                type: 'box' as const,
                xMin: 1,
                xMax: 2,
                yMin: 50,
                yMax,
                backgroundColor: 'rgba(255, 99, 132, 0.25)'
              }
            }
          },
          zoom: {
            zoom: {
              wheel: {
                enabled: true
              },
              pinch: {
                enabled: true
              },
              mode: 'xy' as const
            }
          }
        }
      }),
      [yMax]
    )

    return (
      <>
        <button onClick={() => setYMax(y => y + 10)}>Update options</button>
        <Chart
          {...args}
          options={options}
        />
      </>
    )
  }
}
