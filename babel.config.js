module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      'babel-preset-expo',
      '@babel/preset-typescript',
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
    plugins: [
      ['@babel/plugin-transform-react-jsx', { runtime: 'automatic' }]
    ],
    overrides: [
      // Transform TypeScript files shipped from @expo/metro-runtime for web
      {
        test: (filename) => filename && /node_modules\/@expo\/metro-runtime\/.+\.ts$/.test(filename),
        presets: [[
          '@babel/preset-typescript',
          { allowDeclareFields: true, onlyRemoveTypeImports: true },
        ]],
        plugins: ['@babel/plugin-syntax-typescript'],
      },
      // Ensure JSX inside expo-router build files is transformed for web
      {
        test: (filename) => filename && /node_modules\/expo-router\/build\/.+\.js$/.test(filename),
        plugins: [['@babel/plugin-transform-react-jsx', { runtime: 'automatic', importSource: 'react' }]],
      },
    ],
  };
};
