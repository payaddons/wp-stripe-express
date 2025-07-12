const path = require('path');
const webpack = require('webpack');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const version = require('./package.json').version;

module.exports = (env) => {
	const license = env.license;

	const outputCss = `admin-${license}.css`;
	const outputJS = `admin-${license}.js`;

	return {
		entry: './src/index.tsx',
		output: {
			filename: outputJS,
			path: path.resolve(__dirname, 'dist', license),
		},
		resolve: {
			// Add '.ts' and '.tsx' as resolvable extensions.
			extensions: ['.ts', '.tsx', '.js', '.json'],
			alias: {
				react: path.resolve('./node_modules/react'),
			},
		},
		module: {
			rules: [
				{
					test: /\.ts(x?)$/,
					exclude: /node_modules/,
					use: [
						{
							loader: 'babel-loader',
						},
					],
				},
				{
					test: /\.css$/i,
					use: [
						// Translates CSS into CommonJS
						'style-loader',
						'css-loader',
					],
				},
				{
					test: /\.s[ac]ss$/i,
					use: [
						// Creates `style` nodes from JS strings
						'style-loader',
						MiniCssExtractPlugin.loader,
						// Translates CSS into CommonJS
						'css-loader',
						// Compiles Sass to CSS
						'sass-loader',
					],
				},
				{
					test: [/\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/],
					loader: require.resolve('url-loader'),
					options: {
						limit: 10000,
						name: 'static/images/[name].[ext]',
					},
				},
				{
					test: /\.(eot|ttf|svg|woff|woff2)$/,
					loader: require.resolve('url-loader'),
					options: {
						limit: 40000,
						name: 'static/images/[name].[ext]',
					},
				},
			],
		},
		plugins: [
			new CleanWebpackPlugin(),
			new MiniCssExtractPlugin({
				filename: outputCss,
				chunkFilename: '[name].chunk.css',
			}),
			new webpack.DefinePlugin({
				__VERSION__: JSON.stringify(version),
				__IS_PREMIUM__: JSON.stringify(license === 'premium'),
			}),
		],
	};
};
