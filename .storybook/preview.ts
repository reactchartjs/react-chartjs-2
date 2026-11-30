import type { Preview } from '@storybook/react-vite';
import { configureActions } from 'storybook/actions';

// Chart.js passes deeply nested objects to event handlers
configureActions({
  depth: 5,
});

const preview: Preview = {
  parameters: {
    layout: 'centered',
  },
};

export default preview;
