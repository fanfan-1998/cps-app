/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:53:57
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
    components: path.resolve(__dirname, "..", "src/components"),
    util: path.resolve(__dirname, "..", "..", "util"),
    "mall-ui": path.resolve(__dirname, "..", "..", "mall-ui"),
    "bm-ui": path.resolve(__dirname, "..", "..", "bm-ui"),
  },
  env: {
    LOCATION_APIKEY: JSON.stringify("O7GBZ-S32RU-DKSVT-G32DK-YQPXJ-CQBM2"),
    PROJECT_NAME: JSON.stringify("terminal"),
    IMAGES_BASE_URL: JSON.stringify("https://crm3-static-source.oss-cn-chengdu.aliyuncs.com")
  },
  copy: {
    patterns: [
      { from: "config/MP_verify_lfcCqqKJd2mvZ2ff.txt", to: "www/terminal/" },
    ],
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
    publicPath: "/terminal/",
    staticDirectory: "static",
    enableSourceMap: true,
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
        "/pages/index/index": "/terminal/index",
        "/pages/login/index": "/terminal/login",
        "/pages/blank/index": "/terminal/blank", // 空白页
        "/views/error/index": "/terminal/error",
        "/views/outPage/index": "/terminal/outPage",

        "/views/forgotpassword/index": "/terminal/forgotpassword", // 找回密码
        "/views/setpassword/index": "/terminal/setpassword", // 设置密码
        "/views/register/index": "/terminal/register", // 新终端注册
        "/views/useragreement/index": "/terminal/useragreement", // 用户协议
        "/views/scan/index": "/terminal/scan", // 商品扫码
        "/views/scan/scanrecord/index": "/terminal/scan/scanrecord", // 扫码记录
        "/views/scan/scantips/index": "/terminal/scan/scantips", // 商品扫码提示页面
        "/views/location/index": "/terminal/location", // 定位地址
        "/views/agreement/index": "/terminal/agreement", // 分利协议管理
        "/views/agreement/detail/index": "/terminal/agreement/detail", // 协议详情
        "/views/agreement/sign/index": "/terminal/agreement/sign", // 分利协议签署
        "/views/wallet/index": "/terminal/wallet", // 红包
        "/views/wallet/detail/index": "/terminal/wallet/detail", // 红包明细
        "/views/wallet/withdrawal/index": "/terminal/wallet/withdrawal", // 红包余额提现
        "/views/wallet/scantips/index": "/terminal/wallet/scantips", // 红包余额提现提示页面
        "/views/withdrawalrule/index": "/terminal/withdrawalrule", // 提现规则
        "/views/cost/index": "/terminal/cost", // 费用页面
        "/views/cost/detail/index": "/terminal/cost/detail", // 费用明细
        "/views/cost/verify/index": "/terminal/cost/verify", // 核销明细
        "/views/integrals/index": "/terminal/integrals", // 积分明细
        "/views/scan-list/index": "/terminal/scan-list", // 首页扫码记录
        "/views/goodsdisplay/index": "/terminal/goodsdisplay", // 商品陈列
        "/views/goodsdisplay/details/index": "/terminal/goodsdisplay/details", // 商品陈列执行
        "/views/feedback/index": "/terminal/feedback", // 意见反馈
        "/views/feedback/detail/index": "/terminal/feedback/detail", // 意见反馈详情
        "/views/feedback/scantips/index": "/terminal/feedback/scantips", // 意见反馈提示页面
        "/views/resources/index": "/terminal/resources/index", // 资源签收页面
        "/views/resources/confirm/index": "/terminal/resources/confirm/index", // 资源确认签收页面
        "/views/webview/index": "/terminal/webview",
        "/views/resource-payment/index": "/terminal/resource-payment", // 资源兑付
        "/views/resource-payment/scanrecord/index":
          "/terminal/resource-payment/scanrecord", // 资源兑付扫码信息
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
