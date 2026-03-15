/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-16 10:00:29
 * @Description:
 */
module.exports = {
  env: {
    NODE_ENV: '"production"'
  },
  defineConstants: {},
  mini: {},
  outputRoot: 'www/dist',
  h5: {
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
