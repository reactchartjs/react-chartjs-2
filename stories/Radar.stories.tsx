import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { Radar } from '../src/index.js';
import { data } from '../sandboxes/radar/default/App.js';

const meta = {
  title: 'Components/Radar',
  component: Radar,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof Radar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data,
  },
};
