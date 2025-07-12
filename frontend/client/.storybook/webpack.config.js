// your app's webpack.config.js
const custom = require('../webpack.config.js');

module.exports = async ({ config }) => {
  const newConfig = {...config};
  newConfig.module.rules = newConfig.module.rules.filter(r => !r.test.toString().includes('svg|ico|jpg'));
  newConfig.module.rules = newConfig.module.rules.concat(custom().module.rules);
  newConfig.resolve.extensions.push('.ts', '.tsx');
  return newConfig;
};
