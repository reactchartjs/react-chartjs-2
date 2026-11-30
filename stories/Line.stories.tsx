import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { Line } from '../src/index.js';
import * as defaultLine from '../sandboxes/line/default/App.js';
import * as multiaxisLine from '../sandboxes/line/multiaxis/App.js';

const meta = {
  title: 'Components/Line',
  component: Line,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof Line>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: defaultLine.data,
    options: defaultLine.options,
  },
};

export const MultiAxis: Story = {
  args: {
    data: multiaxisLine.data,
    options: multiaxisLine.options,
  },
};
