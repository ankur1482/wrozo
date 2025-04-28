const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Enable hot reloading
config.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');
config.transformer.minifierPath = require.resolve('metro-minify-terser');
config.transformer.minifierConfig = {
  ecma: 8,
  keep_classnames: true,
  keep_fnames: true,
  module: true,
};

// Enable fast refresh
config.hot = true;

module.exports = config; 