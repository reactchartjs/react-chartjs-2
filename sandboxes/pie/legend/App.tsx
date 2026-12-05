import {
  useRef,
  useState
} from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip
} from 'chart.js'
import { Pie } from 'react-chartjs-2'

// Without the Legend plugin, Chart.js draws no legend on the canvas
ChartJS.register(ArcElement, Tooltip)

const labels = ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange']
const votes = [12, 19, 3, 5, 2, 3]
const backgroundColor = [
  'rgba(255, 99, 132, 0.2)',
  'rgba(54, 162, 235, 0.2)',
  'rgba(255, 206, 86, 0.2)',
  'rgba(75, 192, 192, 0.2)',
  'rgba(153, 102, 255, 0.2)',
  'rgba(255, 159, 64, 0.2)'
]
const borderColor = [
  'rgba(255, 99, 132, 1)',
  'rgba(54, 162, 235, 1)',
  'rgba(255, 206, 86, 1)',
  'rgba(75, 192, 192, 1)',
  'rgba(153, 102, 255, 1)',
  'rgba(255, 159, 64, 1)'
]

export const data = {
  labels,
  datasets: [
    {
      label: '# of Votes',
      data: votes,
      backgroundColor,
      borderColor,
      borderWidth: 1
    }
  ]
}

export function App() {
  const chartRef = useRef<ChartJS<'pie'>>(null)
  const [hidden, setHidden] = useState<boolean[]>([])
  const toggle = (index: number) => {
    const chart = chartRef.current

    if (!chart) {
      return
    }

    // Hides the slice: a legend of datasets would call `setDatasetVisibility`
    chart.toggleDataVisibility(index)
    chart.update()
    setHidden(labels.map((_, i) => !chart.getDataVisibility(i)))
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        width: '100%'
      }}
    >
      <div
        style={{
          flex: 1,
          maxWidth: 400
        }}
      >
        <Pie
          ref={chartRef}
          data={data}
        />
      </div>
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: 'none',
          fontFamily: 'sans-serif',
          fontSize: 14
        }}
      >
        {labels.map((label, index) => (
          <li key={label}>
            <button
              type='button'
              aria-pressed={!hidden[index]}
              onClick={() => toggle(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                width: '100%',
                padding: '4px 0',
                border: 'none',
                background: 'none',
                font: 'inherit',
                cursor: 'pointer',
                textDecoration: hidden[index] ? 'line-through' : 'none'
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  border: `1px solid ${borderColor[index]}`,
                  background: backgroundColor[index]
                }}
              />
              {label}
              <strong
                style={{
                  marginLeft: 'auto',
                  paddingLeft: 16
                }}
              >
                {votes[index]}
              </strong>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
