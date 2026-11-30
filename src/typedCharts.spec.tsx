import { createRef } from 'react';
import { afterEach, describe, it, expect } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { Chart as ChartJS, LinearScale } from 'chart.js';
import type { Plugin } from 'chart.js';
import type { ChartJSOrUndefined } from './types.js';
import { Doughnut, Scatter } from './typedCharts.js';

// The components register their controllers themselves
ChartJS.register(LinearScale);

describe('typedCharts', () => {
  const data = {
    datasets: [],
  };

  afterEach(() => {
    cleanup();
  });

  describe('Scatter', () => {
    it('should render a scatter chart', () => {
      const ref = createRef<ChartJSOrUndefined<'scatter'>>();

      render(<Scatter data={data} options={{ responsive: false }} ref={ref} />);

      expect(ref.current).toBeInstanceOf(ChartJS);
      expect(ref.current?.config).toHaveProperty('type', 'scatter');
    });

    it('should accept plugins of its chart type', () => {
      const element = (
        <Scatter data={data} plugins={[] as Plugin<'scatter'>[]} />
      );

      expect(element.props.plugins).toEqual([]);
    });

    it('should reject plugins of another chart type', () => {
      // @ts-expect-error Plugins of a bar chart do not fit a scatter chart
      const element = <Scatter data={data} plugins={[] as Plugin<'bar'>[]} />;

      expect(element.props.plugins).toEqual([]);
    });

    it('should reject options of another chart type', () => {
      // @ts-expect-error `cutout` is an option of doughnut and pie charts
      const element = <Scatter data={data} options={{ cutout: '75%' }} />;

      expect(element.props.options).toEqual({ cutout: '75%' });
    });
  });

  describe('Doughnut', () => {
    it('should render a doughnut chart', () => {
      const ref = createRef<ChartJSOrUndefined<'doughnut'>>();

      render(
        <Doughnut data={data} options={{ responsive: false }} ref={ref} />
      );

      expect(ref.current).toBeInstanceOf(ChartJS);
      expect(ref.current?.config).toHaveProperty('type', 'doughnut');
    });

    it('should accept options of its chart type', () => {
      const element = <Doughnut data={data} options={{ cutout: '75%' }} />;

      expect(element.props.options).toEqual({ cutout: '75%' });
    });
  });
});
