import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'
import { Line } from 'react-chartjs-2'
import { faker } from '@faker-js/faker'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  annotationPlugin
)

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const
    },
    title: {
      display: true,
      text: 'Chart.js Line Chart with Annotations'
    },
    annotation: {
      annotations: {
        // Without x values, the line goes across the whole chart
        target: {
          type: 'line' as const,
          yMin: 800,
          yMax: 800,
          borderColor: 'rgb(75, 192, 192)',
          borderWidth: 2,
          borderDash: [6, 6],
          label: {
            display: true,
            content: 'Target',
            position: 'end' as const
          }
        },
        // Without y values, the box is as high as the chart
        summer: {
          type: 'box' as const,
          xMin: 'June',
          xMax: 'August',
          backgroundColor: 'rgba(255, 206, 86, 0.2)',
          borderWidth: 0,
          label: {
            display: true,
            content: 'Summer sale',
            position: {
              x: 'center' as const,
              y: 'start' as const
            }
          }
        }
      }
    }
  }
}

const labels = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]

export const data = {
  labels,
  datasets: [
    {
      label: 'Sales',
      data: labels.map(() => faker.number.int({
        min: 0,
        max: 1000
      })),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)'
    }
  ]
}

export function App() {
  return (
    <Line
      options={options}
      data={data}
    />
  )
}
