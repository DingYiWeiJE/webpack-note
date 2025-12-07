const path = require('path');

module.exports = {
  entry: {
    app: './src/index.js',
    adminApp: './src/entry2.js',
  },
  output: {
    filename: '[name]_[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
        // asset/resource：将文件作为独立的资源处理，并生成文件路径。
        // asset/inline：将文件转为 Base64 编码的字符串，内联到 JavaScript 文件中。
        // asset/source：将文件内容作为字符串返回，适用于动态读取的资源。
        // asset：自动选择资源类型（asset/resource 或 asset/inline），基于文件大小或其他条件。
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
      },
    ],
  },
};