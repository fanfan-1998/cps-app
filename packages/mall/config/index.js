/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-18 16:22:41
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
  },
  h5: {
    esnextModules: ["taro-ui-vue"],
    publicPath: "/mall/",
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
        "/pages/blank/index": "/mall/blank",
        "/pages/login/index": "/mall/login",
        "/pages/index/index": "/mall/index",
        "/views/address/index": "/mall/address", //收货地址管理
        "/views/deliveryinfo/index": "/mall/deliveryinfo", //查看收货地址
        "/views/details/index": "/mall/details", //商品详情
        "/views/location/index": "/mall/location", // 定位地址
        "/views/confirm/index": "/mall/confirm", //兑换确认
        "/views/result/index": "/mall/result", //兑换结果
        "/views/car/index": "/mall/car", //购物车
        "/views/integralRecord/index": "/mall/integralRecord", //积分兑换记录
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
