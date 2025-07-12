const path = require( 'path' );
const webpack = require( 'webpack' );
const HtmlWebpackPlugin = require( 'html-webpack-plugin' );
const { CleanWebpackPlugin } = require( 'clean-webpack-plugin' );
const BundleAnalyzerPlugin = require( 'webpack-bundle-analyzer' ).BundleAnalyzerPlugin;

const NODE_ENV = process.env.NODE_ENV;
const isEnvDevelopment = NODE_ENV === 'development';

module.exports = ( env ) => {
	return {
		entry: './src/index.tsx',
		output: {
			path: path.resolve( __dirname, 'dist' ),
		},
		devServer: {
			port: 3000,
			hot: true,
			proxy: {
				'/v1/admin/**': {
					target: 'http://localhost:4000',
					secure: false,
				},
			},
		},
		devtool: 'source-map',
		resolve: {
			// Add '.ts' and '.tsx' as resolvable extensions.
			extensions: [ '.ts', '.tsx', '.js', '.json' ],
			alias: {
				react: path.resolve( './node_modules/react' ),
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
					test: /\.s[ac]ss$/i,
					use: [
						// Creates `style` nodes from JS strings
						'style-loader',
						// Translates CSS into CommonJS
						'css-loader',
						// Compiles Sass to CSS
						'sass-loader',
					],
				},
				{
					test: /\.css$/i,
					use: [
						...[
							isEnvDevelopment && require.resolve( 'style-loader' ),
						].filter( Boolean ),
						// Translates CSS into CommonJS
						'css-loader',
					],
				},
				{
					test: [ /\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/ ],
					loader: require.resolve( 'url-loader' ),
					options: {
						limit: 10000,
						name: 'static/images/[name].[ext]',
					},
				},
				{
					test: /\.(eot|ttf|svg|woff|woff2)$/,
					// loader: 'file-loader?name=static/fonts/[name].[hash:8].[ext]',
					loader: require.resolve('url-loader'),
					options: {
						limit: 40000,
						name: 'static/images/[name].[hash:8].[ext]',
					},
				},
				// All output '.js' files will have any sourcemaps re-processed by 'source-map-loader'.
				{
					enforce: 'pre',
					test: /\.js$/,
					loader: 'source-map-loader',
				},
			],
		},
		plugins: [
			new CleanWebpackPlugin(),
			new HtmlWebpackPlugin( {
				template: __dirname + '/src/index.html',
			} ),
			new webpack.DefinePlugin( {
				__IS_PREMIUM__: JSON.stringify(env.license === 'premium'),
			} ),
			...[ isEnvDevelopment && new BundleAnalyzerPlugin() ].filter( Boolean ),
		],
	};
};
