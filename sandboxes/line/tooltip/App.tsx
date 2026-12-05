import type { TooltipModel } from 'chart.js'
import {
  useMemo,
  useState
} from 'react'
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
import { Line } from 'react-chartjs-2'
import { faker } from '@faker-js/faker'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']

export const data = {
  labels,
  datasets: [
    {
      label: 'Dataset 1',
      data: labels.map(() => faker.number.int({
        min: -1000,
        max: 1000
      })),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.5)'
    },
    {
      label: 'Dataset 2',
      data: labels.map(() => faker.number.int({
        min: -1000,
        max: 1000
      })),
      borderColor: 'rgb(53, 162, 235)',
      backgroundColor: 'rgba(53, 162, 235, 0.5)'
    }
  ]
}

interface TooltipContext {
  chart: ChartJS
  tooltip: TooltipModel<'line'>
}

interface TooltipState {
  x: number
  y: number
  // The tooltip goes on the side of the point with more room
  side: 'left' | 'right'
  title: string
  items: {
    label: string
    value: string
    color: string
  }[]
}

export function App() {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  // New options update the chart, and Chart.js calls `external` again after an update
  const options = useMemo(() => ({
    responsive: true,
    interaction: {
      mode: 'index' as const,
      intersect: false
    },
    plugins: {
      legend: {
        position: 'top' as const
      },
      title: {
        display: true,
        text: 'Chart.js Line Chart with a Custom Tooltip'
      },
      tooltip: {
        // No tooltip on the canvas
        enabled: false,
        external({ chart, tooltip }: TooltipContext) {
          if (tooltip.opacity === 0) {
            setTooltip(null)
            return
          }

          setTooltip({
            x: tooltip.caretX,
            y: tooltip.caretY,
            side: tooltip.caretX > chart.width / 2 ? 'left' : 'right',
            title: tooltip.title.join(' '),
            items: tooltip.dataPoints.map((point, index) => ({
              label: point.dataset.label ?? '',
              value: point.formattedValue,
              color: tooltip.labelColors[index]?.borderColor as string
            }))
          })
        }
      }
    }
  }), [])

  return (
    <div
      style={{
        position: 'relative',
        width: '100%'
      }}
    >
      <Line
        options={options}
        data={data}
      />
      {tooltip && (
        <div
          style={{
            position: 'absolute',
            left: tooltip.x,
            top: tooltip.y,
            transform: tooltip.side === 'right'
              ? 'translate(12px, -50%)'
              : 'translate(calc(-100% - 12px), -50%)',
            // Under the pointer, the tooltip would take it off the canvas and hide itself
            pointerEvents: 'none',
            padding: '8px 12px',
            borderRadius: 6,
            background: 'white',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
            fontFamily: 'sans-serif',
            fontSize: 13,
            whiteSpace: 'nowrap'
          }}
        >
          <strong>
            {tooltip.title}
          </strong>
          {tooltip.items.map(item => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 4
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: item.color
                }}
              />
              {item.label}
              <strong
                style={{
                  marginLeft: 'auto'
                }}
              >
                {item.value}
              </strong>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
