import { configure, addParameters } from '@storybook/react';
import '../src/i18n';
import '../src/scss/main.scss';
// import '../src/scss/themes/itstripe-elements-theme-green.scss';

// automatically import all files ending in *.stories.js
const req = require.context('../src', true, /\.stories\.(js|ts|tsx)$/);
function loadStories() {
  req.keys().forEach(filename => req(filename));
}

configure(loadStories, module);

addParameters({
  options: {
    hierarchySeparator: /\/|\./,
  },
});
