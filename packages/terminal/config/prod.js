/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-18 11:17:19
 * @Description:
 */
module.exports = {
  env: {
    NODE_ENV: '"production"',
  },
  defineConstants: {},
  mini: {
    webpackChain(chain, webpack) {
      chain.merge({performance: {maxEntrypointSize: 10000000, maxAssetSize: 30000000}})
    },
  },
  outputRoot: process.env.TARO_ENV === "h5" ? "www/terminal" : "dist",
  h5: {
    webpackChain(chain) {
      chain.merge({
        plugin: {
          install: {
            plugin: require("compression-webpack-plugin"),
          },
        },
      });
      // 代码分析
      // chain.plugin('analyzer')
      //   .use(require('webpack-bundle-analyzer').BundleAnalyzerPlugin, [])
    },
  },
};
