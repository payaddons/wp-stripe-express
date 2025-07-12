const baseConfig = require('./webpack.base.config');

module.exports = (env) => {
  return {
    stats: 'errors-only',
    output: {
      library: 'itstripe-elements',
      libraryTarget: 'umd',
    },
    optimization: {
      minimize: env && env.noMinimize? false : true,
    },
    ...baseConfig
  }
};