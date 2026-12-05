import {
  Chart as ChartJS,
  TimeScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import { Line } from 'react-chartjs-2'
import { faker } from '@faker-js/faker'

ChartJS.register(
  TimeScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const
    },
    title: {
      display: true,
      text: 'Chart.js Line Chart with a Time Scale'
    }
  },
  scales: {
    x: {
      type: 'time' as const,
      time: {
        unit: 'week' as const,
        // date-fns formats: Jan 5 on the axis, Jan 3, 2025 in the tooltip
        displayFormats: {
          week: 'MMM d'
        },
        tooltipFormat: 'PP'
      }
    }
  }
}

// The time scale keeps the gaps between the dates
const dates = [
  '2025-01-03',
  '2025-01-06',
  '2025-01-07',
  '2025-01-15',
  '2025-01-20',
  '2025-01-21',
  '2025-02-03',
  '2025-02-10',
  '2025-02-24',
  '2025-02-28'
]

export const data = {
  datasets: [
    {
      label: 'Dataset 1',
      data: dates.map(date => ({
        x: date,
        y: faker.number.int({
          min: -1000,
          max: 1000
        })
      })),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)'
    },
    {
      label: 'Dataset 2',
      data: dates.map(date => ({
        x: date,
        y: faker.number.int({
          min: -1000,
          max: 1000
        })
      })),
      borderColor: 'rgb(53, 162, 235)',
      backgroundColor: 'rgba(53, 162, 235, 0.5)'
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
