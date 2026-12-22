import {
  vi,
  beforeEach,
  afterEach,
  describe,
  it,
  expect
} from 'vitest'
import {
  render,
  cleanup,
  fireEvent
} from '@testing-library/react'
import { createRef } from 'react'
import 'chart.js/auto'
import { Chart as ChartJS } from 'chart.js'
import type { Plugin } from 'chart.js'
import type {
  ChartJSOrUndefined,
  ForwardedRef
} from './types.js'
import { Chart } from './chart.js'

describe('Chart', () => {
  const data = {
    labels: ['red', 'blue'],
    datasets: [{
      label: 'colors',
      data: [1, 2]
    }]
  }
  const options = {
    responsive: false
  }
  let chart: any, update: any, destroy: any
  const ref = (el: ChartJS<any> | undefined | null): void => {
    chart = el

    if (chart) {
      update = vi.spyOn(chart, 'update')
      destroy = vi.spyOn(chart, 'destroy')
    }
  }

  beforeEach(() => {
    chart = null
  })

  afterEach(() => {
    if (chart) {
      chart.destroy()
    }

    cleanup()

    if (update) {
      update.mockClear()
    }

    if (destroy) {
      destroy.mockClear()
    }
  })

  it('should not pollute props', () => {
    render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(data).toStrictEqual({
      labels: ['red', 'blue'],
      datasets: [{
        label: 'colors',
        data: [1, 2]
      }]
    })

    // expect(options).toStrictEqual({
    //   responsive: false,
    // });
  })

  it('should set ref to chart instance', () => {
    render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart).toBeTruthy()
    expect(chart instanceof ChartJS).toBe(true)
  })

  describe('forwarded ref', () => {
    const chartWithRef = (chartRef: ForwardedRef<ChartJSOrUndefined<any>>, type: 'bar' | 'line' = 'bar') => (
      <Chart
        ref={chartRef}
        data={data}
        options={options}
        type={type}
      />
    )
    const chartsWithRefs = (firstRef: ForwardedRef<ChartJSOrUndefined<any>>, secondRef: ForwardedRef<ChartJSOrUndefined<any>>) => (
      <>
        <Chart
          ref={firstRef}
          id='first'
          data={data}
          options={options}
          type='bar'
        />
        <Chart
          ref={secondRef}
          id='second'
          data={data}
          options={options}
          type='bar'
        />
      </>
    )

    it('should pass the current chart to a new ref', () => {
      const firstRef = createRef<ChartJS<any>>()
      const nextRef = createRef<ChartJS<any>>()
      const { rerender, unmount } = render(chartWithRef(firstRef))
      const instance = firstRef.current

      expect(instance).toBeInstanceOf(ChartJS)

      rerender(chartWithRef(nextRef))

      expect(firstRef.current).toBe(null)
      expect(nextRef.current).toBe(instance)

      unmount()

      expect(nextRef.current).toBe(null)
    })

    it('should clear the ref when the parent removes it', () => {
      const callbackRef = vi.fn<(instance: unknown) => void>()
      const { rerender } = render(chartWithRef(callbackRef))

      rerender(chartWithRef(null))

      expect(callbackRef).toHaveBeenCalledTimes(2)
      expect(callbackRef).toHaveBeenLastCalledWith(null)
    })

    it('should keep the ref when it moves to a chart rendered earlier', () => {
      const sharedRef = createRef<ChartJS<any>>()
      const { rerender } = render(chartsWithRefs(null, sharedRef))

      rerender(chartsWithRefs(sharedRef, null))

      expect(sharedRef.current?.canvas.id).toBe('first')
    })

    it('should keep both refs when two charts swap them', () => {
      const firstRef = createRef<ChartJS<any>>()
      const secondRef = createRef<ChartJS<any>>()
      const { rerender } = render(chartsWithRefs(firstRef, secondRef))

      rerender(chartsWithRefs(secondRef, firstRef))

      expect(firstRef.current?.canvas.id).toBe('second')
      expect(secondRef.current?.canvas.id).toBe('first')
    })

    it('should not call an inline callback ref again when the parent rerenders', () => {
      const onRef = vi.fn<(instance: unknown) => void>()
      const { rerender } = render(chartWithRef(instance => onRef(instance)))

      rerender(chartWithRef(instance => onRef(instance)))

      expect(onRef).toHaveBeenCalledTimes(1)
    })

    it('should pass a recreated chart to the ref that changed with the type', () => {
      const firstRef = createRef<ChartJS<any>>()
      const nextRef = createRef<ChartJS<any>>()
      const { rerender } = render(chartWithRef(firstRef))

      rerender(chartWithRef(nextRef, 'line'))

      expect(firstRef.current).toBe(null)
      expect(nextRef.current?.config).toHaveProperty('type', 'line')
    })

    it('should call a callback ref with null and the new chart when the type changes', () => {
      const callbackRef = vi.fn<(instance: unknown) => void>()
      const { rerender } = render(chartWithRef(callbackRef))

      rerender(chartWithRef(callbackRef, 'line'))

      expect(callbackRef.mock.calls).toEqual([
        [expect.any(ChartJS)],
        [null],
        [expect.any(ChartJS)]
      ])
    })
  })

  it('should pass props onto chart', () => {
    render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(data)
    expect(chart.config.options).toMatchObject(options)
    expect(chart.config.type).toEqual('bar')
  })

  it('should pass new data on data change', () => {
    const newData = {
      labels: ['red', 'blue'],
      datasets: [{
        label: 'colors',
        data: [2, 1]
      }]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )
    // const meta = chart.config.data.datasets[0]._meta;
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    // make sure that other properties were maintained
    // expect(chart.config.data.datasets[0]._meta).toEqual(meta);
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should pass labels of each axis onto chart', () => {
    const axisData = {
      xLabels: ['Mon', 'Tue'],
      yLabels: ['low', 'high'],
      datasets: []
    }

    render(
      <Chart
        ref={ref}
        data={axisData}
        options={options}
        type='line'
      />
    )

    expect(chart.config.data).toMatchObject(axisData)
  })

  it.each(['xLabels', 'yLabels'])('should update chart when only %s change', (key) => {
    const axisData = {
      xLabels: ['Mon', 'Tue'],
      yLabels: ['low', 'high'],
      datasets: []
    }
    const newData = {
      ...axisData,
      [key]: ['new', 'labels']
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={axisData}
        options={options}
        type='line'
      />
    )

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='line'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    expect(update).toHaveBeenCalledTimes(1)
  })

  it('should properly update with entirely new data', () => {
    const newData = {
      labels: ['purple', 'pink'],
      datasets: [{
        label: 'new-colors',
        data: [1, 10]
      }]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )
    const meta = chart.config.data.datasets[0]._meta
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    expect(meta).not.toEqual(chart.config.data.datasets[0])
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should properly update with a new chart type', () => {
    const newType = 'line'
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )
    const originalChartDestroy = destroy

    rerender(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type={newType}
      />
    )

    expect(originalChartDestroy).toHaveBeenCalled()
  })

  it('should properly maintain order with new data', () => {
    const oldData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'new-colors',
          data: [1, 2]
        },
        {
          label: 'colors',
          data: [3, 2]
        }
      ]
    }
    const newData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'colors',
          data: [4, 5]
        },
        {
          label: 'new-colors',
          data: [1, 2]
        }
      ]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={oldData}
        options={options}
        type='bar'
      />
    )
    const meta = {
      ...chart._metasets
    }
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    expect(meta[0]).toBe(chart._metasets[1])
    expect(meta[1]).toBe(chart._metasets[0])
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should properly update when original data did not exist', () => {
    const oldData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'new-colors',
          data: []
        },
        {
          label: 'colors',
          data: [3, 2]
        }
      ]
    }
    const newData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'colors',
          data: [4, 5]
        },
        {
          label: 'new-colors',
          data: [1, 2]
        }
      ]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={oldData}
        options={options}
        type='bar'
      />
    )

    // even when we feed the data as undefined, the constructor will
    // force it to []. Here we force it back
    chart.config.data.datasets[0].data = undefined

    const meta = {
      ...chart._metasets
    }
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    expect(meta[0]).toBe(chart._metasets[1])
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should properly update when incoming data does not exist', () => {
    const oldData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'new-colors',
          data: [1, 2]
        },
        {
          label: 'colors',
          data: [3, 2]
        }
      ]
    }
    const newData = {
      labels: ['red', 'blue'],
      datasets: [
        {
          label: 'colors',
          data: [4, 5]
        },
        {
          label: 'new-colors',
          data: []
        }
      ]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={oldData}
        options={options}
        type='bar'
      />
    )
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
      />
    )

    expect(chart.config.data).toMatchObject(newData)
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should reset an option removed from the options', () => {
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={{
          responsive: false,
          indexAxis: 'y'
        }}
        type='bar'
      />
    )

    expect(chart.options.indexAxis).toBe('y')

    const { id } = chart

    rerender(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart.options.indexAxis).toBe('x')
    expect(chart.id).toBe(id)
  })

  it('should reset the options when the options prop is removed', () => {
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={{
          plugins: {
            title: {
              display: true,
              text: 'Title'
            }
          }
        }}
        type='bar'
      />
    )

    expect(chart.options.plugins?.title?.display).toBe(true)

    rerender(
      <Chart
        ref={ref}
        data={data}
        type='bar'
      />
    )

    expect(chart.options.plugins?.title?.display).toBe(false)
  })

  it('should keep options set on the chart instance on options change', () => {
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={{
          responsive: false,
          indexAxis: 'y'
        }}
        type='bar'
      />
    )

    chart.options.scales!.x!.min = 1

    rerender(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart.options.scales!.x!.min).toBe(1)
  })

  it('should pass new options on options change', () => {
    const newOptions = {
      responsive: true
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )
    const id = chart.id

    rerender(
      <Chart
        ref={ref}
        data={data}
        options={newOptions}
        type='bar'
      />
    )

    expect(chart.options).toMatchObject(newOptions)
    expect(update).toHaveBeenCalled()
    expect(chart.id).toEqual(id)
  })

  it('should destroy and rerender when set to redraw', () => {
    const newData = {
      labels: ['red', 'blue'],
      datasets: [{
        label: 'colors',
        data: [2, 1]
      }]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
        redraw
      />
    )
    // const id = chart.id;
    const originalChartDestroy = destroy

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
        redraw
      />
    )

    expect(originalChartDestroy).toHaveBeenCalled()
  })

  it('should use the latest data when another update arrives during a redraw', async () => {
    const bar = (values: number[]) => (
      <Chart
        ref={ref}
        type='bar'
        data={{
          datasets: [{
            data: values
          }]
        }}
        options={options}
        redraw
      />
    )
    const { rerender } = render(bar([1, 2]))

    rerender(bar([3, 4]))
    rerender(bar([5, 6]))

    await vi.waitFor(() => expect(chart).toBeTruthy())
    expect(chart.data.datasets[0].data).toEqual([5, 6])
  })

  it('should use the latest type when it changes twice before recreation', async () => {
    const withType = (type: 'bar' | 'line' | 'radar') => (
      <Chart
        ref={ref}
        type={type}
        data={data}
        options={options}
      />
    )
    const { rerender } = render(withType('bar'))

    rerender(withType('line'))
    rerender(withType('radar'))

    await vi.waitFor(() => expect(chart).toBeTruthy())
    expect(chart.config.type).toBe('radar')
  })

  it('should recreate the chart once when the type and the data change with redraw', () => {
    const callbackRef = vi.fn<(instance: unknown) => void>()
    const { rerender } = render(
      <Chart
        ref={callbackRef}
        type='bar'
        data={data}
        options={options}
        redraw
      />
    )

    rerender(
      <Chart
        ref={callbackRef}
        type='line'
        data={{
          datasets: [{
            data: [3, 4]
          }]
        }}
        options={options}
        redraw
      />
    )

    expect(callbackRef.mock.calls).toEqual([
      [expect.any(ChartJS)],
      [null],
      [expect.any(ChartJS)]
    ])
  })

  it('should destroy when unmounted', () => {
    const { unmount } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart).toBeTruthy()

    unmount()

    expect(chart).toBe(null)
  })

  it('should add className', () => {
    render(
      <Chart
        ref={ref}
        className='chart-example'
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(chart).toBeTruthy()
    expect(chart.canvas).toHaveProperty('className')
    expect(chart.canvas).toHaveClass('chart-example')
  })

  it('should call onClick', () => {
    const onClick = vi.fn<() => void>()
    const { getByTestId } = render(
      <Chart
        ref={ref}
        data-testid='canvas'
        data={data}
        options={options}
        type='bar'
        onClick={onClick}
      />
    )

    fireEvent.click(getByTestId('canvas'))

    expect(onClick).toHaveBeenCalled()
  })

  it('should show fallback content if given', () => {
    const fallback = <p data-testid='fallbackContent'>Fallback content</p>
    const { getByTestId } = render(
      <Chart
        ref={ref}
        className='chart-example'
        data={data}
        options={options}
        type='bar'
        fallbackContent={fallback}
      />
    )

    expect(chart).toBeTruthy()
    expect(chart.canvas).toContainElement(getByTestId('fallbackContent'))
  })

  it('should pass through aria labels to the canvas element', () => {
    const ariaLabel = 'ARIA LABEL'

    render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
        aria-label={ariaLabel}
      />
    )

    expect(chart.canvas.getAttribute('aria-label')).toBe(ariaLabel)
  })

  it('should rerender datasets with same labels', () => {
    const getData = () => ({
      labels: [1, 2, 3],
      datasets: [
        {
          label: '',
          data: [5, 6, 7]
        },
        {
          label: '',
          data: [3, 2, 1]
        }
      ]
    })
    const { rerender } = render(
      <Chart
        ref={ref}
        type='line'
        data={getData()}
      />
    )
    const [prevDataset1, prevDataset2] = chart.config.data.datasets

    rerender(
      <Chart
        ref={ref}
        type='line'
        data={getData()}
      />
    )

    const [nextDataset1, nextDataset2] = chart.config.data.datasets

    expect(prevDataset1).toBe(nextDataset1)
    expect(prevDataset2).not.toBe(nextDataset2)
  })

  it('should rerender datasets with id', () => {
    const getData = () => ({
      labels: [1, 2, 3],
      datasets: [
        {
          id: 1,
          label: '',
          data: [5, 6, 7]
        },
        {
          id: 2,
          label: '',
          data: [3, 2, 1]
        }
      ]
    })
    const { rerender } = render(
      <Chart
        ref={ref}
        datasetIdKey='id'
        type='line'
        data={getData()}
      />
    )
    const [prevDataset1, prevDataset2] = chart.config.data.datasets

    rerender(
      <Chart
        ref={ref}
        datasetIdKey='id'
        type='line'
        data={getData()}
      />
    )

    const [nextDataset1, nextDataset2] = chart.config.data.datasets

    expect(prevDataset1).toBe(nextDataset1)
    expect(prevDataset2).toBe(nextDataset2)
  })

  it('should pass updateMode prop to update method', () => {
    const newData = {
      labels: ['purple', 'pink'],
      datasets: [{
        label: 'new-colors',
        data: [1, 10]
      }]
    }
    const { rerender } = render(
      <Chart
        ref={ref}
        data={data}
        options={options}
        type='bar'
        updateMode='active'
      />
    )

    rerender(
      <Chart
        ref={ref}
        data={newData}
        options={options}
        type='bar'
        updateMode='active'
      />
    )

    expect(update).toHaveBeenCalledTimes(1)
    expect(update).toHaveBeenCalledWith('active')
  })

  it('should accept plugins of its chart type', () => {
    const element = (
      <Chart
        type='radar'
        data={data}
        plugins={[] as Plugin<'radar'>[]}
      />
    )

    expect(element.props.plugins).toEqual([])
  })

  it('should accept plugins typed for another chart type', () => {
    const element = (
      <Chart
        type='scatter'
        data={data}
        plugins={[] as Plugin<'bar'>[]}
      />
    )

    expect(element.props.plugins).toEqual([])
  })

  it('should accept datasets of different chart types', () => {
    const multiTypeData = {
      datasets: [
        {
          type: 'line' as const,
          label: 'Dataset 1',
          data: []
        },
        {
          type: 'bar' as const,
          label: 'Dataset 2',
          data: []
        }
      ]
    }
    const element = (
      <Chart
        type='bar'
        data={multiTypeData}
      />
    )

    expect(element.props.data).toBe(multiTypeData)
  })
})
