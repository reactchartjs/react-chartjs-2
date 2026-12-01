# react-chartjs-2

<img align="right" width="150" height="150" alt="Logo" src="website/src/assets/logo.svg">

React components for <a href="https://www.chartjs.org">Chart.js</a>, the most popular charting library.

Supports Chart.js v4. For Chart.js v3, see [Using with Chart.js v3](https://react-chartjs-2.js.org/docs/chartjs-v3/).

[![NPM version][npm]][npm-url]
[![Downloads][downloads]][downloads-url]
[![Build status][build]][build-url]
[![Coverage status][coverage]][coverage-url]
[![Bundle size][size]][size-url]

[npm]: https://img.shields.io/npm/v/react-chartjs-2.svg
[npm-url]: https://www.npmjs.com/package/react-chartjs-2

[downloads]: https://img.shields.io/npm/dm/react-chartjs-2.svg
[downloads-url]: https://www.npmjs.com/package/react-chartjs-2

[build]: https://img.shields.io/github/actions/workflow/status/reactchartjs/react-chartjs-2/tests.yml?branch=master
[build-url]: https://github.com/reactchartjs/react-chartjs-2/actions

[coverage]: https://img.shields.io/codecov/c/github/reactchartjs/react-chartjs-2.svg
[coverage-url]: https://app.codecov.io/gh/reactchartjs/react-chartjs-2

[size]: https://img.shields.io/bundlejs/size/react-chartjs-2?externals=chart.js,react
[size-url]: https://bundlejs.com/?q=react-chartjs-2&config=%7B%22esbuild%22%3A%7B%22external%22%3A%5B%22chart.js%22%2C%22react%22%5D%7D%7D

<br />
<a href="#quickstart">Quickstart</a>
<span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
<a href="#docs">Docs</a>
<span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
<a href="https://react-chartjs-2.js.org/faq/">FAQ</a>
<br />
<hr />

## Quickstart

Install this library with peer dependencies:

```bash
pnpm add react-chartjs-2 chart.js
# or
yarn add react-chartjs-2 chart.js
# or
npm i react-chartjs-2 chart.js
```

react-chartjs-2 needs `chart.js@^4.1.1`.

Then, import and use individual components:

```jsx
import { Doughnut } from 'react-chartjs-2';

<Doughnut data={...} />
```

## Docs

- [Migration to v6](https://react-chartjs-2.js.org/docs/migration-to-v6/)
- [Migration to v4](https://react-chartjs-2.js.org/docs/migration-to-v4/)
- [Working with datasets](https://react-chartjs-2.js.org/docs/working-with-datasets/)
- [Working with events](https://react-chartjs-2.js.org/docs/working-with-events/)
- [FAQ](https://react-chartjs-2.js.org/faq/)
- [Components](https://react-chartjs-2.js.org/components/)
- [Examples](https://react-chartjs-2.js.org/examples/)

## License

[MIT Licensed](LICENSE)
Copyright (c) 2020 Jeremy Ayerst
