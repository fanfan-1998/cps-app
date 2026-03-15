/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-23 10:49:02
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
    PROJECT_NAME: JSON.stringify("guide"),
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
    publicPath: "/guide/",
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
        "/pages/blank/index": "/guide/blank", // 空白页
        "/pages/login/index": "/guide/login",
        "/pages/index/index": "/guide/index",
        "/pages/error/index": "/guide/error",
        "/views/forgotpassword/index": "/guide/forgotpassword", // 找回密码
        "/views/setpassword/index": "/guide/setpassword", // 设置密码
        "/views/register/index": "/guide/register", // 新终端注册
        "/views/scan/index": "/guide/scan", // 商品扫码
        "/views/scan/scanrecord/index": "/guide/scan/scanrecord", // 扫码记录
        "/views/scan/scantips/index": "/guide/scan/scantips", // 商品扫码提示页面
        "/views/location/index": "/guide/location", // 定位地址
        "/views/agreement/index": "/guide/agreement", // 分利协议管理
        "/views/agreement/detail/index": "/guide/agreement/detail", // 协议详情
        "/views/agreement/sign/index": "/guide/agreement/sign", // 分利协议签署
        "/views/wallet/index": "/guide/wallet", // 红包记录
        "/views/wallet/detail/index": "/guide/wallet/detail", // 红包明细
        "/views/wallet/withdrawal/index": "/guide/wallet/withdrawal", // 红包余额提现
        "/views/withdrawalrule/index": "/guide/withdrawalrule", // 提现规则
        // "/views/cost/index": "/dealer/cost", // 费用页面
        // "/views/cost/detail/index": "/dealer/cost/detail", // 费用明细
        // "/views/cost/verify/index": "/dealer/cost/verify", // 核销明细
        // "/views/integrals/index": "/dealer/integrals", // 积分明细
        "/views/scan-list/index": "/guide/scan-list", // 首页扫码记录
        "/views/scanrecord/index": "/guide/scanrecord",
        "/views/agreement/sign/index": "/guide/agreement/sign",
        // "/views/channel/index": "/dealer/channel",
        // "/views/terminal-scanout/index": "/dealer/terminal-scanout", // 终端扫码出库
        // "/views/terminal-detailed/index": "/dealer/terminal-detailed", // 终端清单
        "/views/webview/index": "/guide/webview",
        "/views/activity/index": "/guide/activity", //活动管理
        "/views/activity/detail/index": "/guide/activity/detail", //活动详情
        "/views/scheduling/index": "/guide/scheduling", // 排班管理
        "/views/scheduling/scheduling-list/index":
          "/guide/scheduling/scheduling-list", // 排班列表
        "/views/scheduling/scheduling-apply/index":
          "/guide/scheduling/scheduling-apply", // 排班申请
        "/views/scheduling/scheduling-terminal/index":
          "/guide/scheduling/scheduling-terminal", // 排班申请终端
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
