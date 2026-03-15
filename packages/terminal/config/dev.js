/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-09 10:50:47
 * @Description:
 */
const devConf = {
  port: 8080, // 设置端口号
  open: true, // 是否自动弹出浏览器页面
  // host: '0.0.0.0'
}

// const baseUrl = 'http://139.9.159.191:8086'
const baseUrl = 'https://crm4-to.biz-united.com.cn'
// const baseUrl = 'http://172.16.1.77:31383'


module.exports = {
  env: {
    NODE_ENV: '"development"'
  },
  defineConstants: {
  },
  mini: {
    webpackChain: (chain, webpack) => {
      chain.merge({
        performance: {maxEntrypointSize: 10000000, maxAssetSize: 30000000},
        plugin: {
          install: {
            plugin: require('terser-webpack-plugin'),
            args: [
              {
                terserOptions: {
                  compress: true, // 默认使用terser压缩
                  // mangle: false,
                  keep_classnames: true, // 不改变class名称
                  keep_fnames: true, // 不改变函数名称
                },
              },
            ],
          },
        },
      })
    },
  },
  weapp: {
    module: {
      postcss: {
        autoprefixer: {
          enable: true
        },
        // 小程序端样式引用本地资源内联配置
        url: {
          enable: true,
          config: {
            limit: 10240 // 文件大小限制
          }
        }
      }
    }
  },
  h5: {
    webpackChain: (chain, webpack) => {
      chain.merge({
        ignoreWarnings: [
          // 忽略 async/await 警告
          /async\/await/,
          /EnvironmentNotSupportAsyncWarning/
        ]
      })
    },
    devServer: {
      ...devConf,
      proxy: {
        // '/mdm/': {
        //   // target: 'http://139.9.159.191:8086',
        //   target: 'http://192.168.43.249:8086',
        //   pathRewrite: { '^/mdm/': '/mdm/' },
        //   changeOrigin: true,
        //   secure: false,
        // },
        // '/crm-cps-mobile/': {
        //   // target: 'http://139.9.159.191:8085',
        //   target: 'http://192.168.43.249:8085',
        //   pathRewrite: { '^/crm-cps-mobile/': '/crm-cps-mobile/' },
        //   changeOrigin: true,
        //   secure: false
        // },
        // '/upload/': {
        //   target: 'http://192.168.1.102:8084',
        //   pathRewrite: { '^/upload/': '/upload/' },
        //   changeOrigin: true,
        //   secure: false
        // }
        '/mdm/': {
          // target: 'http://139.9.159.191:8086',
          target: baseUrl,
          pathRewrite: { '^/mdm/': '/mdm/' },
          changeOrigin: true,
          secure: false,
        },
        '/crm-mdm/': {
          // target: 'http://139.9.159.191:8086',
          target: baseUrl,
          pathRewrite: { '^/crm-mdm/': '/crm-mdm/' },
          changeOrigin: true,
          secure: false,
        },
        '/cps-mobile/': {
          // target: 'http://139.9.159.191:8085',
          // target: 'http://139.9.159.191:8086',
          target: baseUrl,
          // target: "http://172.16.1.77:31383", //杨申本地
          pathRewrite: { '^/cps-mobile/': '/cps-mobile/' },
          changeOrigin: true,
          secure: false
        },
        '/upload/': {
          target: baseUrl,
          // target: 'http://139.9.159.191:8084',
          pathRewrite: { '^/upload/': '/upload/' },
          changeOrigin: true,
          secure: false
        },
        '/cps/': {
          // target: 'http://139.9.159.191:8087',
          target: baseUrl,
          pathRewrite: { '^/cps/': '/cps/' },
          changeOrigin: true,
          secure: false
        },
        '/cps-mall/': {
          target: 'http://139.9.159.191:8091',
          pathRewrite: { '^/cps-mall/': '/cps-mall/' },
          changeOrigin: true,
          secure: false
        },
        '/ws/': {
          target: 'https://apis.map.qq.com',
          pathRewrite: { '^/ws/': '/ws/' },
          changeOrigin: true,
          secure: false
        },
        '/crm-cps-mobile/': {
          target: baseUrl,
          // target: "http://172.16.1.77:31383", //杨申本地
          pathRewrite: { '^/crm-cps-mobile/': '/crm-cps-mobile/' },
          changeOrigin: true,
          secure: false
        }
      }
    }
  }
}
