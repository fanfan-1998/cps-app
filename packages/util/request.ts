import Taro from "@tarojs/taro";
import { Http } from "@crm/weapp-utils";
import getBaseUrl from "./config";

let userType = ''

const http = new Http({
  baseUrl: process.env.TARO_ENV === "weapp" ? getBaseUrl() : "",
  timeout: 240000,
  adapter: function () {
    return Taro.request;
  },
});


let requestMsg= {};
let index = 0;
let repeatedExit = false;
http.interceptors.request.use(
  (config) => {
    requestMsg[config.url] = consoleInfo(config)
    let newConfig;
    if (http.beforeRequest) {
      newConfig = http.beforeRequest(config);
    }
    config.index = index
    index = index + 1
    userType = newConfig ? newConfig?.header?.userType : config?.header?.userType
    return newConfig ? newConfig : config;
  },
  (err) => {
    console.log("err>>>", err);
    return Promise.reject(err);
  }
);

http.interceptors.response.use(
  (res) => {
    //
    /**
     * ---------- jwt 过期操作 start -----------
     * 对于长时间（5分钟）没有操作的用户 服务器会把jwt过期处理
     * 每次接口请求后，会把response header 里面最新的jwt存储起来
     * 最为后续请求的新的jwt
     */
    const { header } = res
    if ( header ) {
      const { jwt } = header
      if (jwt) {
        Taro.setStorageSync('userJwt', jwt)
      }
    }
    requestMsg[res.config.url](res)

    if(res.config.url.indexOf('apis.map.qq.com') !== -1 && res.data.status === 0) {
      return Promise.resolve(res.data.result);
    }
    //  ---------- jwt 过期操作 end -----------
    if (res.statusCode === 200) {
      if (res.data) {
        // 文件上传返回的data typeof === string
        const data =
          typeof res.data === "string" ? JSON.parse(res.data) : res.data;
        if (data.success) {
          const result =
            typeof data.result === 'boolean' ? data.result :
              data.result ? data.result : data.data;
          return Promise.resolve(result);
        } else {
          let { responseCode } = res.data;
          if (responseCode === "401" || responseCode === "601") {
            if (http.refreshLogin) {
              http.refreshLogin();
            } else {
              if (responseCode === "601") {
                loginOutOfDate()
              } else {
                const tip = http.interceptionError.error(res);
                Taro.showToast({
                  title: tip,
                  icon: "none",
                  duration: 3000,
                });
                setTimeout(() => {
                  Taro.removeStorageSync("userInfo");
                  Taro.removeStorageSync("userJwt");
                  wx.miniProgram && wx.miniProgram.postMessage({ data: {} });
                  Taro.redirectTo({
                    url: "/pages/login/index",
                  });
                }, 1500);
              }
            }
          } else {
            // 接口不需要抛错误提示
            if (http.withoutErrorToast && http.withoutErrorToast(res.config)) {

            } else {
              const tip = http.interceptionError.error(res);
              console.log('error4')
              if (tip) {
                Taro.showToast({
                  title: tip,
                  icon: "none",
                  duration: 3000,
                });
              }
            }

            return Promise.reject(res);
          }
        }
      } else {
        console.log('error1')
        const tip = http.interceptionError.error(res);
        if (tip) {
          Taro.showToast({
            title: tip,
            icon: "none",
            duration: 3000,
          });
        }
        return Promise.reject(res);
      }
    } else if (res.statusCode === 601) {
      if (userType === 'consumer') {
        http.refreshLogin && http.refreshLogin()
      } else {
        loginOutOfDate()
      }
    } else {
      const tip = http.interceptionError.exceptionError(res);
      if (tip) {
        console.log('error2')
        Taro.showToast({
          title: tip,
          icon: "none",
          duration: 3000,
        });
      }
      return Promise.reject(res);
    }
  },
  (err) => {
    const tip = http.interceptionError.exceptionError(err);
    console.log('error3')
    if (tip) {
      Taro.showToast({
        title: tip,
        icon: "none",
        duration: 3000,
      });
    }
    return Promise.reject(err);
  }
);

function consoleInfo(config) {
  const c = config
  return function (res) {
    console.groupCollapsed('请求url ===============>', c.url);
    console.log("请求参数 ===>", c.data);
    console.log("请求配置 ===>", c);
    console.log('返回参数 ====>', res.data);
    console.groupEnd()
    delete requestMsg[res.config.url]
  }
}
export { http };

export default {
  get(url, data, header = {}) {
    return http.request({ url, method: "GET", data, header });
  },
  post(url, data, header = {}) {
    return http.request({ url, method: "POST", data, header });
  },
  patch(url, data, header = {}) {
    return http.request({ url, method: "PATCH", data, header });
  },
  delete(url, data, header = {}) {
    return http.request({ url, method: "DELETE", data, header });
  },
  form(url, data, header = {}, userType) {
    let options = {
      url,
      method: "POST",
      data,
      header: {
        ...header,
        userType: userType,
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
    };
    return http.request(options);
  },
  upload(data, header = {}) {
    let adapter = function () {
      return Taro.uploadFile;
    };
    let opts = {
      ...data,
      header,
      adapter,
    };
    return http.request(opts);
  },
};

const loginOutOfDate = () => {
  if(repeatedExit) {
    return;
  }
  repeatedExit = true;
  const { app } = Taro.getCurrentInstance();
  const pages = app.config.pages;
  const url = pages.includes("pages/login/index")
    ? "/pages/login/index"
    : "/views/login/index";
  Taro.showModal({
    title: "提示",
    content: "登录已失效，请重新登录~",
    showCancel: false,
    success: function (res) {
      if (res.confirm) {
        Taro.removeStorageSync("userInfo");
        Taro.removeStorageSync("userJwt");
        wx.miniProgram &&
          wx.miniProgram.postMessage({ data: {} });
        Taro.redirectTo({
          url,
        });
      }
      repeatedExit = false;
    },
  });
}
