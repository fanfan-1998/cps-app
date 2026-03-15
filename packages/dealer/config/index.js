/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:49:11
 * @Description:
 */
const path = require("path");
const config = {
  projectName: "cps-h5",
  date: "2021-7-22",
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: "src",
  outputRoot: "dist",
  compiler: {
    type: "webpack5",
    prebundle: {
      exclude: ["taro-ui-vue"],
    },
  },
  cache: {
    enable: false, // Webpack 持久化缓存配置，建议开启。默认配置请参考：https://docs.taro.zone/docs/config-detail#cache
  },
  plugins: ["@tarojs/plugin-html"],
  defineConstants: {
    "process.env.LIB_ENV": '"lib"',
  },
  alias: {
    "@": path.resolve(__dirname, "..", "src"),
    utils: path.resolve(__dirname, "..", "src/utils"),
    api: path.resolve(__dirname, "..", "src/api"),
  },
  env: {
    LOCATION_APIKEY: JSON.stringify("GC4BZ-MHL3J-BN6F5-KHPA4-B2DJ6-2CFXY"),
    PROJECT_NAME: JSON.stringify("dealer"),
    IMAGES_BASE_URL: JSON.stringify("https://crm3-static-source.oss-cn-chengdu.aliyuncs.com")
  },
  copy: {
    patterns: [],
    options: {},
  },
  framework: "vue",
  mini: {
    compile: {
      exclude: [(modulePath) => modulePath.indexOf("weixin-js-sdk") >= 0],
    },
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      url: {
        enable: true,
        config: {
          limit: 1024, // 设定转换尺寸上限
        },
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: "module", // 转换模式，取值为 global/module
          generateScopedName: "[name]__[local]___[hash:base64:5]",
        },
      },
    },
    optimizeMainPackage: { enable: true }, // 解决 vendor.js 包体积过大的问题
  },
  h5: {
    esnextModules: ["taro-ui-vue"],
    publicPath: "/dealer/",
    staticDirectory: "static",
    postcss: {
      autoprefixer: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: "module", // 转换模式，取值为 global/module
          generateScopedName: "[name]__[local]___[hash:base64:5]",
        },
      },
    },
    router: {
      mode: "browser",
      customRoutes: {
        "/pages/outPage/index": "/dealer/outPage",
        "/pages/blank/index": "/dealer/blank", // 空白页
        "/pages/login/index": "/dealer/login",
        "/pages/index/index": "/dealer/index",
        "/pages/error/index": "/dealer/error",
        "/views/forgotpassword/index": "/dealer/forgotpassword", // 找回密码
        "/views/setpassword/index": "/dealer/setpassword", // 设置密码
        "/views/register/index": "/dealer/register", // 新终端注册
        "/views/scan/index": "/dealer/scan", // 商品扫码
        "/views/scan/scanrecord/index": "/dealer/scan/scanrecord", // 扫码记录
        "/views/scan/scantips/index": "/dealer/scan/scantips", // 商品扫码提示页面
        "/views/location/index": "/dealer/location", // 定位地址
        "/views/agreement/index": "/dealer/agreement", // 分利协议管理
        "/views/agreement/detail/index": "/dealer/agreement/detail", // 协议详情
        "/views/agreement/sign/index": "/dealer/agreement/sign", // 分利协议签署
        "/views/wallet/index": "/dealer/wallet", // 红包记录
        "/views/wallet/detail/index": "/dealer/wallet/detail", // 红包明细
        "/views/wallet/withdrawal/index": "/dealer/wallet/withdrawal", // 红包余额提现
        "/views/withdrawalrule/index": "/dealer/withdrawalrule", // 提现规则
        "/views/cost/index": "/dealer/cost", // 费用页面
        "/views/cost/detail/index": "/dealer/cost/detail", // 费用明细
        "/views/cost/verify/index": "/dealer/cost/verify", // 核销明细
        "/views/integrals/index": "/dealer/integrals", // 积分明细
        "/views/scan-list/index": "/dealer/scan-list", // 首页扫码记录
        "/views/scanrecord/index": "/dealer/scanrecord",
        "/views/agreement/sign/index": "/dealer/agreement/sign",
        "/views/channel/index": "/dealer/channel",
        "/views/terminal-scanout/index": "/dealer/terminal-scanout", // 终端扫码出库
        "/views/terminal-detailed/index": "/dealer/terminal-detailed", // 终端清单
        "/views/webview/index": "/dealer/webview",
        "/views/coupon/index": "/terminal/coupon", // 卡券
      },
    },
  },
  sass: {
    resource: path.resolve(__dirname, "..", "src/assets/style/default.scss"),
  },
};

module.exports = function (merge) {
  if (process.env.NODE_ENV === "development") {
    return merge({}, config, require("./dev"));
  }
  return merge({}, config, require("./prod"));
};
