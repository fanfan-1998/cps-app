/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-13 14:28:13
 * @Description:
 */
const devConf = {
  port: 8081, // 设置端口号
  open: true, // 是否自动弹出浏览器页面
  // host: 'localhost',
}

const baseUrl = '/'

module.exports = {
  env: {
    NODE_ENV: '"development"',
  },
  defineConstants: {},
  mini: {},
  weapp: {
    module: {
      postcss: {
        autoprefixer: {
          enable: true,
        },
        // 小程序端样式引用本地资源内联配置
        url: {
          enable: true,
          config: {
            limit: 10240, // 文件大小限制
          },
        },
      },
    },
  },
  h5: {
    devServer: {
      ...devConf,
      proxy: {
        "/crm-mdm/": {
          target: "https://itn-crm3-uat.biz-united.com.cn",
          // target: "http://139.155.42.79:31301",
          pathRewrite: { "^/crm-mdm/": "/crm-mdm/" },
          changeOrigin: true,
          secure: false,
        },
        "/crm-workflow/": {
          // target: "http://139.155.42.79:31326",
          // target: "http://139.155.42.79:31466",
          target: "https://itn-crm3-uat.biz-united.com.cn",
          pathRewrite: { "^/crm-workflow/": "/crm-workflow/" },
          changeOrigin: true,
          secure: false,
        },
        "/crm-sfa/": {
          // target: "http://139.155.42.79:31346",
          // target: "http://139.155.42.79:31346",
          target: "https://itn-crm3-uat.biz-united.com.cn",
          pathRewrite: { "^/crm-sfa/": "/crm-sfa/" },
          changeOrigin: true,
          secure: false,
        },
        "/crm-venus/v1/": {
          target: 'https://itn-crm3-uat.biz-united.com.cn',
          pathRewrite: { "^/crm-venus/v1/": "/crm-venus/v1/" },
          changeOrigin: true,
          secure: false,
        },
      },
    },
  },
};
