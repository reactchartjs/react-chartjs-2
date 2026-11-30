import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../stories/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  viteFinal(config) {
    // The sandboxes import the package by its name: stories run them on the sources
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        'react-chartjs-2': fileURLToPath(
          new URL('../src/index.ts', import.meta.url)
        ),
      },
    };

    return config;
  },
};

export default config;
