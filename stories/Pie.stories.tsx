import type {
  Meta,
  StoryObj
} from '@storybook/react-vite'
import { useState } from 'react'
import { faker } from '@faker-js/faker'
import 'chart.js/auto'
import { Pie } from '../src/index.js'
import { data } from '../sandboxes/pie/default/App.js'

const meta = {
  title: 'Components/Pie',
  component: Pie,
  args: {
    width: 500,
    height: 400
  }
} satisfies Meta<typeof Pie>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data
  }
}

function randomDataset() {
  return {
    value: faker.number.int({
      min: -100,
      max: 100
    }),
    color: faker.color.rgb()
  }
}

export const Dynamic: Story = {
  args: {
    data
  },
  render: function Render(args) {
    const [datasets, setDatasets] = useState(() => [randomDataset()])
    const onAdd = () => {
      setDatasets(datasets => [...datasets, randomDataset()])
    }
    const onRemove = () => {
      setDatasets(datasets => datasets.slice(0, -1))
    }
    const data = {
      labels: datasets.map((_, i) => `#${i}`),
      datasets: [
        {
          data: datasets.map(({ value }) => value),
          backgroundColor: datasets.map(({ color }) => color)
        }
      ]
    }

    return (
      <>
        <Pie
          {...args}
          data={data}
        />
        <button onClick={onRemove}>Remove</button>
        <button onClick={onAdd}>Add</button>
        <ul>
          {datasets.map(({ value, color }, i) => (
            <li
              key={i}
              style={{
                backgroundColor: color
              }}
            >
              {value}
            </li>
          ))}
        </ul>
      </>
    )
  }
}
