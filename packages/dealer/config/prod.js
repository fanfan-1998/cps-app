/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-19 17:58:31
 * @Description:
 */
module.exports = {
  env: {
    NODE_ENV: '"production"'
  },
  defineConstants: {},
  mini: {},
  outputRoot: process.env.TARO_ENV === "h5" ? "www/terminal" : "dist",
  h5: {
    webpackChain (chain) {
      chain.merge({
        plugin: {
          install: {
            plugin: require('compression-webpack-plugin')
          }
        }
      });
    }
    /**
     * 如果h5端编译后体积过大，可以使用webpack-bundle-analyzer插件对打包体积进行分析。
     * 参考代码如下：
     * webpackChain (chain) {
     *   chain.plugin('analyzer')
     *     .use(require('webpack-bundle-analyzer').BundleAnalyzerPlugin, [])
     * }
     */
  }
}
