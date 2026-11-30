import type {
  Meta,
  StoryObj
} from '@storybook/react-vite'
import {
  useState,
  useEffect
} from 'react'
import 'chart.js/auto'
import { Doughnut } from '../src/index.js'
import { data } from '../sandboxes/doughnut/default/App.js'

const meta = {
  title: 'Components/Doughnut',
  component: Doughnut,
  args: {
    width: 500,
    height: 400
  }
} satisfies Meta<typeof Doughnut>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data
  }
}

export const Rotation: Story = {
  args: {
    data
  },
  render: function Render(args) {
    const [rotation, setRotation] = useState(0)

    useEffect(() => {
      const interval = setInterval(() => {
        setRotation(rotation => rotation + 90)
      }, 3000)

      return () => clearInterval(interval)
    }, [])

    return (
      <Doughnut
        {...args}
        options={{
          rotation
        }}
      />
    )
  }
}
