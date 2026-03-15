/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-02 19:08:18
 * @Description:
 */
const devConf = {
  port: 8080, // 设置端口号
  open: true, // 是否自动弹出浏览器页面
  // host: '0.0.0.0'
}

// const baseUrl = 'http://139.9.159.191:8086'
const baseUrl = 'https://itn-crm3-to.biz-united.com.cn'

module.exports = {
  env: {
    NODE_ENV: '"development"'
  },
  defineConstants: {
  },
  mini: {},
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
    devServer: {
      ...devConf,
      proxy: {
        '/mdm/': {
          target: 'http://139.9.159.191:8086',
          // target: 'http://139.9.138.171',
          // target: 'http://192.168.0.125:52085',
          pathRewrite: { '^/mdm/': '/mdm/' },
          changeOrigin: true,
          secure: false,
        },
        '/cps-mobile/': {
          target: 'http://139.9.159.191:8085',
          // target: 'http://139.9.138.171',
          // target: 'http://192.168.0.125:52085',
          pathRewrite: { '^/cps-mobile/': '/cps-mobile/' },
          changeOrigin: true,
          secure: false
        },
        '/cps-mall/': {
          target: 'http://139.9.159.191:8091',
          // target: 'http://139.9.138.171',
          // target: 'http://192.168.0.125:52085',
          pathRewrite: { '^/cps-mall/': '/cps-mall/' },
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
