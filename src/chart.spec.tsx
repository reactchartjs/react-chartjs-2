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
  fireEvent,
  waitFor
} from '@testing-library/react'
import { createRef } from 'react'
import 'chart.js/auto'
import { Chart as ChartJS } from 'chart.js'
import type { Plugin } from 'chart.js'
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

  it('should pass the current chart to a replacement forwarded ref', () => {
    const firstRef = createRef<ChartJS<'bar'>>()
    const nextRef = vi.fn<(instance: unknown) => void>()
    const { rerender, unmount } = render(
      <Chart
        ref={firstRef}
        data={data}
        options={options}
        type='bar'
      />
    )
    const instance = firstRef.current

    expect(instance).toBeInstanceOf(ChartJS)
    rerender(
      <Chart
        ref={nextRef}
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(firstRef.current === null).toBe(true)
    expect(nextRef).toHaveBeenCalledTimes(1)
    expect(nextRef.mock.lastCall?.[0] === instance).toBe(true)

    unmount()
    expect(nextRef.mock.lastCall?.[0] === null).toBe(true)
  })

  it('should clear the forwarded ref when the parent removes it', () => {
    const firstRef = vi.fn<(instance: unknown) => void>()
    const view = render(
      <Chart
        ref={firstRef}
        data={data}
        options={options}
        type='bar'
      />
    )
    const canvas = view.container.querySelector('canvas')!
    const instance = ChartJS.getChart(canvas)

    view.rerender(
      <Chart
        data={data}
        options={options}
        type='bar'
      />
    )

    expect(firstRef.mock.lastCall?.[0] === null).toBe(true)
    expect(ChartJS.getChart(canvas) === instance).toBe(true)
  })

  it('should keep the forwarded ref when it moves to a chart rendered earlier', () => {
    const sharedRef = createRef<ChartJS<'bar'>>()
    const charts = (active: 'first' | 'second') => (
      <>
        <Chart
          ref={active === 'first' ? sharedRef : null}
          id='first'
          data={data}
          options={options}
          type='bar'
        />
        <Chart
          ref={active === 'second' ? sharedRef : null}
          id='second'
          data={data}
          options={options}
          type='bar'
        />
      </>
    )
    const { rerender } = render(charts('second'))

    expect(sharedRef.current?.canvas.id).toBe('second')

    rerender(charts('first'))

    expect(sharedRef.current?.canvas.id).toBe('first')
  })

  it('should keep both forwarded refs when two charts swap them', () => {
    const firstRef = createRef<ChartJS<'bar'>>()
    const secondRef = createRef<ChartJS<'bar'>>()
    const charts = (swapped: boolean) => (
      <>
        <Chart
          ref={swapped ? secondRef : firstRef}
          id='first'
          data={data}
          options={options}
          type='bar'
        />
        <Chart
          ref={swapped ? firstRef : secondRef}
          id='second'
          data={data}
          options={options}
          type='bar'
        />
      </>
    )
    const { rerender } = render(charts(false))

    rerender(charts(true))

    expect(firstRef.current?.canvas.id).toBe('second')
    expect(secondRef.current?.canvas.id).toBe('first')
  })

  it('should not call an inline callback ref again when the parent rerenders', () => {
    const onRef = vi.fn<(instance: unknown) => void>()
    const chartWithInlineRef = () => (
      <Chart
        ref={instance => onRef(instance)}
        data={data}
        options={options}
        type='bar'
      />
    )
    const { rerender } = render(chartWithInlineRef())

    rerender(chartWithInlineRef())

    expect(onRef).toHaveBeenCalledTimes(1)
  })

  it('should clear the latest callback ref when unmounted', () => {
    const firstRef = vi.fn<(instance: unknown) => void>()
    const latestRef = vi.fn<(instance: unknown) => void>()
    const chartWithRef = (callbackRef: (instance: unknown) => void) => (
      <Chart
        ref={callbackRef}
        data={data}
        options={options}
        type='bar'
      />
    )
    const { rerender, unmount } = render(chartWithRef(firstRef))

    rerender(chartWithRef(latestRef))
    unmount()

    expect(firstRef).toHaveBeenCalledTimes(1)
    expect(latestRef.mock.calls).toEqual([[null]])
  })

  it.each([true, false])('should use the latest forwarded ref for a pending chart (same render: %s)', async (sameRender) => {
    const firstRef = vi.fn<(instance: unknown) => void>()
    const nextRef = vi.fn<(instance: unknown) => void>()
    const { rerender } = render(
      <Chart
        ref={firstRef}
        data={data}
        options={options}
        type='bar'
      />
    )

    rerender(
      <Chart
        ref={sameRender ? nextRef : firstRef}
        data={data}
        options={options}
        type='line'
      />
    )
    rerender(
      <Chart
        ref={nextRef}
        data={data}
        options={options}
        type='line'
      />
    )

    await waitFor(() => expect(nextRef.mock.lastCall?.[0]).toBeInstanceOf(ChartJS))
    expect(nextRef).toHaveBeenCalledTimes(1)
    expect(firstRef.mock.lastCall?.[0] === null).toBe(true)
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
