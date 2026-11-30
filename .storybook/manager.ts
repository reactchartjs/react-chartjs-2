import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'react-chartjs-2',
    brandUrl: 'https://react-chartjs-2.js.org',
  }),
  panelPosition: 'right',
});
