import type { Meta, StoryObj } from '@storybook/react-vite';
import 'chart.js/auto';
import { PolarArea } from '../src/index.js';
import { data } from '../sandboxes/polarArea/default/App.js';

const meta = {
  title: 'Components/PolarArea',
  component: PolarArea,
  args: {
    width: 500,
    height: 400,
  },
} satisfies Meta<typeof PolarArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data,
  },
};
