/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:43:27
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
    PROJECT_NAME: JSON.stringify("customer"),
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
    publicPath: "/customer/",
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
        "/pages/outPage/index": "/customer/outPage",
        "/pages/index/index": "/customer/index",
        "/pages/person/index": "/customer/person",
        "/pages/blank/index": "/customer/blank",
        "/pages/scanBlank/index": "/customer/scanBlank",
        "/pages/error/index": "/customer/error",
        "/views/records/index": "/customer/records",
        "/views/turntable/index": "/customer/turntable",
        "/views/address/index": "/customer/address",
        "/views/location/index": "/customer/location",
        "/views/winrecord/index": "/customer/winrecord",
        "/views/scan/index": "/customer/scan",
        "/views/integraldetails/index": "/customer/integraldetails",
        "/views/bonus/index": "/customer/bonus",
        "/views/scanrecord/index": "/customer/scanrecord",
        "/views/giftrecord/index": "/customer/giftrecord",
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
