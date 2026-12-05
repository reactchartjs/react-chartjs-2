import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { Bar } from 'react-chartjs-2'
import { faker } from '@faker-js/faker'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip
)

export const options = {
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Chart.js Bar Chart with Data Labels'
    },
    datalabels: {
      anchor: 'end' as const,
      align: 'end' as const,
      formatter: (value: number) => `$${value}`
    }
  },
  scales: {
    y: {
      // Room above the highest bar for its label
      grace: '10%'
    }
  }
}

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']

export const data = {
  labels,
  datasets: [
    {
      label: 'Sales',
      data: labels.map(() => faker.number.int({
        min: 0,
        max: 1000
      })),
      backgroundColor: 'rgba(53, 162, 235, 0.5)'
    }
  ]
}

export function App() {
  return (
    <Bar
      options={options}
      data={data}
      plugins={[ChartDataLabels]}
    />
  )
}
