module.exports = function (api) {
  const presets = [
    '@babel/preset-env',
    '@babel/preset-react',
    '@babel/preset-typescript',
  ];

  const plugins = [
    [ '@babel/plugin-proposal-decorators', { legacy: true }],
    [ '@babel/plugin-proposal-class-properties', { loose: true }],
    [ '@babel/plugin-syntax-dynamic-import' ],
    [ '@babel/plugin-transform-async-to-generator' ],
    [ '@babel/plugin-transform-runtime' ],
  ];

  if (api) {
    api.cache(true);
  }

  return {
    presets,
    plugins,
  };
};
