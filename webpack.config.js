const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (_env, argv) => ({
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash:10].js',
    publicPath: 'auto', // mengikuti lokasi remoteEntry.js
    uniqueName: 'pemilih_data',
    clean: true,
  },
  devtool: argv.mode === 'production' ? false : 'source-map',
  resolve: { extensions: ['.jsx', '.js'] },
  module: {
    // JSX klasik: elemen dibuat oleh React milik host, jadi aman untuk beda versi React.
    rules: [{ test: /\.jsx?$/, include: path.resolve(__dirname, 'src'), loader: 'esbuild-loader', options: { target: 'es2020', loader: 'jsx' } }],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'pemilih_data',
      filename: 'remoteEntry.js',
      exposes: { './PemilihData': './src/PemilihData.jsx' },
      // react-dom tidak dibagikan: komponen ini tidak memakainya, hanya halaman contoh.
      shared: { react: { singleton: true, requiredVersion: false } },
    }),
    new HtmlWebpackPlugin({ template: './src/index.html', chunks: ['main'] }),
  ],
  devServer: { port: 4174, headers: { 'Access-Control-Allow-Origin': '*' } },
  performance: { hints: false },
});
