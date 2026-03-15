/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: FengJie
 * @LastEditTime: 2022-12-01 15:10:52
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
          target: "https://itn-crm3-to.biz-united.com.cn",
          pathRewrite: { "^/crm-mdm/": "/crm-mdm/" },
          changeOrigin: true,
          secure: false,
        },
        // "/crm-tpm/": {
        //   target: "http://itn-crm3-to.biz-united.com.cn",
        //   pathRewrite: { "^/crm-tpm/": "/crm-tpm/" },
        //   changeOrigin: true,
        //   secure: false,
        // },
        "/crm-workflow/": {
          target: "https://itn-crm3-to.biz-united.com.cn",
          pathRewrite: { "^/crm-workflow/": "/crm-workflow/" },
          changeOrigin: true,
          secure: false,
        },
        "/crm-sfa/": {
          target: "https://itn-crm3-to.biz-united.com.cn",
          pathRewrite: { "^/crm-sfa/": "/crm-sfa/" },
          changeOrigin: true,
          secure: false,
        },
        "/crm-venus/v1/": {
          target: "https://itn-crm3-to.biz-united.com.cn",
          pathRewrite: { "^/crm-venus/v1/": "/crm-venus/v1/" },
          changeOrigin: true,
          secure: false,
        },
      },
    },
  },
};
