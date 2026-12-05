import { useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip
} from 'chart.js'
import zoomPlugin from 'chartjs-plugin-zoom'
import { Line } from 'react-chartjs-2'
import { faker } from '@faker-js/faker'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  zoomPlugin
)

export const options = {
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Chart.js Line Chart with Zoom and Pan'
    },
    zoom: {
      // Only along the x axis: a vertical swipe on a phone still scrolls the page
      pan: {
        enabled: true,
        mode: 'x' as const
      },
      zoom: {
        wheel: {
          enabled: true,
          // The wheel scrolls the page, and Ctrl + wheel zooms the chart
          modifierKey: 'ctrl' as const
        },
        pinch: {
          enabled: true
        },
        mode: 'x' as const
      },
      limits: {
        // No panning or zooming out past the data
        x: {
          min: 'original' as const,
          max: 'original' as const
        }
      }
    }
  }
}

const labels = Array.from({
  length: 100
}, (_, index) => `Day ${index + 1}`)

export const data = {
  labels,
  datasets: [
    {
      label: 'Dataset 1',
      // A wave with noise
      data: labels.map((_, index) => Math.round(Math.sin(index / 10) * 500) + faker.number.int({
        min: -100,
        max: 100
      })),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)'
    }
  ]
}

export function App() {
  const chartRef = useRef<ChartJS<'line'>>(null)

  return (
    <div
      style={{
        width: '100%',
        fontFamily: 'sans-serif',
        fontSize: 14,
        textAlign: 'center'
      }}
    >
      <Line
        ref={chartRef}
        options={options}
        data={data}
      />
      <p>
        Drag to pan, zoom with Ctrl + wheel or a pinch.
        {' '}
        <button
          type='button'
          onClick={() => chartRef.current?.resetZoom()}
        >
          Reset zoom
        </button>
      </p>
    </div>
  )
}
