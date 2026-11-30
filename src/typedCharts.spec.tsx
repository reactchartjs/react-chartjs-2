import {
  describe,
  it,
  expect
} from 'vitest'
import type { Plugin } from 'chart.js'
import {
  Doughnut,
  Scatter
} from './typedCharts.js'

describe('typedCharts', () => {
  const data = {
    datasets: []
  }

  describe('Scatter', () => {
    it('should accept plugins of its chart type', () => {
      const element = (
        <Scatter
          data={data}
          plugins={[] as Plugin<'scatter'>[]}
        />
      )

      expect(element.props.plugins).toEqual([])
    })

    it('should reject plugins of another chart type', () => {
      const element = (
        <Scatter
          data={data}
          // @ts-expect-error Plugins of a bar chart do not fit a scatter chart
          plugins={[] as Plugin<'bar'>[]}
        />
      )

      expect(element.props.plugins).toEqual([])
    })

    it('should reject options of another chart type', () => {
      const element = (
        <Scatter
          data={data}
          options={{
            // @ts-expect-error `cutout` is an option of doughnut and pie charts
            cutout: '75%'
          }}
        />
      )

      expect(element.props.options).toEqual({
        cutout: '75%'
      })
    })
  })

  describe('Doughnut', () => {
    it('should accept options of its chart type', () => {
      const element = (
        <Doughnut
          data={data}
          options={{
            cutout: '75%'
          }}
        />
      )

      expect(element.props.options).toEqual({
        cutout: '75%'
      })
    })
  })
})
