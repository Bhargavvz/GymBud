const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add resolver for web platform
config.resolver = {
  ...config.resolver,
  sourceExts: [...(config.resolver.sourceExts || []), 'jsx', 'js', 'ts', 'tsx', 'json'],
};

// Configure the Metro bundler
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
  assetPlugins: ['expo-asset/tools/hashAssetFiles'],
  minifierConfig: {
    // Improve source map handling
    keep_classnames: true,
    keep_fnames: true,
  },
};

// Disable symbolication to avoid anonymous file errors
config.server = {
  ...config.server,
  rewriteRequestUrl: (url) => {
    if (url.includes('symbolicate')) {
      // Return a fake URL to bypass symbolication
      return url.replace('symbolicate', 'fake-symbolicate');
    }
    return url;
  },
};

// Add custom middleware to handle errors
if (!config.server) config.server = {};
config.server.enhanceMiddleware = (middleware) => {
  return (req, res, next) => {
    // Intercept symbolication requests
    if (req.url && (req.url.includes('symbolicate') || req.url.includes('fake-symbolicate'))) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ stack: [] }));
      return;
    }
    return middleware(req, res, next);
  };
};

module.exports = config;
