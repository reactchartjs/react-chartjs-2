import { createRef } from 'react'
import {
  afterEach,
  describe,
  it,
  expect
} from 'vitest'
import {
  render,
  cleanup
} from '@testing-library/react'
import {
  Chart as ChartJS,
  ArcElement,
  DoughnutController,
  LinearScale,
  PointElement,
  ScatterController
} from 'chart.js'
import type { Plugin } from 'chart.js'
import type { ChartJSOrUndefined } from './types.js'
import {
  Doughnut,
  Scatter
} from './typedCharts.js'

// The components register their controllers themselves
ChartJS.register(ArcElement, LinearScale, PointElement)

describe('typedCharts', () => {
  const data = {
    datasets: []
  }

  afterEach(() => {
    cleanup()
  })

  describe('Scatter', () => {
    const scatterData = {
      datasets: [
        {
          data: [
            {
              x: 1,
              y: 1
            }
          ]
        }
      ]
    }

    it('should render a scatter chart', () => {
      const ref = createRef<ChartJSOrUndefined<'scatter'>>()

      render(
        <Scatter
          ref={ref}
          data={scatterData}
          options={{
            responsive: false
          }}
        />
      )

      expect(ref.current?.getDatasetMeta(0).controller).toBeInstanceOf(ScatterController)
    })

    it('should pass the chart instance to a ref', () => {
      const ref = createRef<ChartJSOrUndefined<'scatter'>>()

      render(
        <Scatter
          ref={ref}
          data={scatterData}
          options={{
            responsive: false
          }}
        />
      )

      expect(ref.current).toBeInstanceOf(ChartJS)
    })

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
    const doughnutData = {
      datasets: [
        {
          data: [1]
        }
      ]
    }

    it('should render a doughnut chart', () => {
      const ref = createRef<ChartJSOrUndefined<'doughnut'>>()

      render(
        <Doughnut
          ref={ref}
          data={doughnutData}
          options={{
            responsive: false
          }}
        />
      )

      expect(ref.current?.getDatasetMeta(0).controller).toBeInstanceOf(DoughnutController)
    })

    it('should pass options to the chart', () => {
      const ref = createRef<ChartJSOrUndefined<'doughnut'>>()

      render(
        <Doughnut
          ref={ref}
          data={doughnutData}
          options={{
            responsive: false,
            cutout: '75%'
          }}
        />
      )

      expect(ref.current?.options).toHaveProperty('cutout', '75%')
    })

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
