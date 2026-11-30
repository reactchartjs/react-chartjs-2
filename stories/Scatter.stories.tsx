import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { Scatter } from '../src/index.js';
import { data, options } from '../sandboxes/scatter/default/App.js';

const meta = {
  title: 'Components/Scatter',
  component: Scatter,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof Scatter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data,
    options,
  },
};
