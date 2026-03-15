/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-10 10:20:22
 * @Description:
 */
/**
 * compression-webpack-plugin  Gzip压缩
 */
module.exports = {
  env: {
    NODE_ENV: '"production"'
  },
  defineConstants: {},
  mini: {},
  outputRoot: 'www/mall',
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
