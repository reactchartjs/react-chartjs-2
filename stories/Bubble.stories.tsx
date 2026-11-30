import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { Bubble } from '../src/index.js';
import { data, options } from '../sandboxes/bubble/default/App.js';

const meta = {
  title: 'Components/Bubble',
  component: Bubble,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof Bubble>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data,
    options,
  },
};
