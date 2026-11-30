import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { Bar } from '../src/index.js';
import * as verticalBar from '../sandboxes/bar/vertical/App.js';
import * as horizontalBar from '../sandboxes/bar/horizontal/App.js';
import * as stackedBar from '../sandboxes/bar/stacked/App.js';
import * as groupedBar from '../sandboxes/bar/grouped/App.js';

const meta = {
  title: 'Components/Bar',
  component: Bar,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof Bar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  args: {
    data: verticalBar.data,
    options: verticalBar.options,
  },
};

export const Horizontal: Story = {
  args: {
    data: horizontalBar.data,
    options: horizontalBar.options,
  },
};

export const Stacked: Story = {
  args: {
    data: stackedBar.data,
    options: stackedBar.options,
  },
};

export const Grouped: Story = {
  args: {
    data: groupedBar.data,
    options: groupedBar.options,
  },
};
