/*
 * @Author: 李洋
 * @Date: 2021-08-09 13:54:02
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-06 10:31:02
 * @Description: 请求
 */
import Taro from "@tarojs/taro";
import api from "../api";
import { getBaseUrl, isEmpty } from "./common";
import showModal from "./showModal";
let isGoNext = true, loading = false;
const cpsRequest = {
  request: function ({ url, method, data = {}, config = {

  }, oauth2 = true }) {
    const userInfo = Taro.getStorageSync("userInfo") || {}
    const { router } = Taro.getCurrentInstance();
    let path: any = window?.location?.pathname;
    if (process.env.TARO_ENV === "weapp") {
      path = router?.path;
    }
    if (!['/mall/login',
      '/mall/blank',
      '/mall/forgotpassword',
      '/mall/setpassword',
      '/pages/login/index',
      '/pages/forgotpassword/index',
      '/pages/setpassword/index',
      '/pages/blank/index'].includes(path)) {
      if (isEmpty(userInfo) && isGoNext) {
        showModal({
          title: '提示',
          content: '登陆已失效请退出登陆！',
          onOk: () => {
            Taro.removeStorageSync("userInfo");
            wx.miniProgram && wx.miniProgram.postMessage({ data: {} })
            Taro.redirectTo({
              url: '/pages/login/index',
            });
          }
        })
        isGoNext = false;
        return false;
      }
    }
    if (!loading) {
      Taro.showLoading({ title: "加载中..." });
      loading = true;
    }
    return new Promise(async (resolve, reject) => {
      if (userInfo.loginUserToken) {
        const header = config?.header || {};
        config.header = {
          loginUserToken: userInfo.loginUserToken,
          ...header
        }
      }
      try {
        const _result = await Taro.request({
          url: getBaseUrl(url) + url,
          method,
          data,
          credentials: 'same-origin',
          ...config
        });
        if (_result.statusCode === 401) {
          // 未认证，重新请求 token
          await cpsRequest.getToken();
          const result = await cpsRequest.request({
            url,
            method,
            data,
            oauth2,
            config
          });
          resolve(result);
        } else if (_result.statusCode >= 200 && _result.statusCode < 400) {
          if (loading) {
            Taro.hideLoading();
            loading = false;
          };
          const { code, status, result, message, errorMsg, responseCode } = _result.data;
          const newCode = code || status || responseCode;
          if (code === 200) {
            resolve(result || result === 0 || result === false ? result : true);
          } else {
            resolve(false);
            if (newCode === 401 || newCode == 601) {
              //无刷新token接口，目前只能退出登陆
              if (isGoNext) {
                showModal({
                  title: '提示',
                  content: '登陆已失效请退出登陆！',
                  onOk: () => {
                    Taro.removeStorageSync("userInfo");
                    wx.miniProgram && wx.miniProgram.postMessage({ data: {} })
                    Taro.redirectTo({
                      url: '/pages/login/index',
                    });
                  }
                })
              }
              isGoNext = false;
            } else {
              Taro.showToast({
                title: String(message || errorMsg),
                icon: "none",
                duration: 3000
              });
            }
          }
        } else {
          reject({
            code: "9999",
            message: "服务端出错",
            data: {}
          });
        }
      } catch (error) {
        resolve(false);
        console.log('error>>>', error);
      }
    });
  },
  // 获取token
  getToken: async function () {
    const userId = Taro.getStorageSync("userId");
    const result = await Taro.request({
      url: api.login.TOKEN_GET,
      method: "GET",
      data: { userId }
    });
    Taro.setStorageSync("token", result.data.data.token);
  }
};

export default {
  get(url, data = {}, config = {}) {
    return cpsRequest.request({ url, method: "GET", data, config });
  },
  post(url, data = {}, config = {}) {
    return cpsRequest.request({ url, method: "POST", data, config });
  },
  patch(url, data, config = {}) {
    return cpsRequest.request({ url, method: "PATCH", data, config });
  },
  upload(params) {
    return Taro.uploadFile({
      ...params
    })
  },
  // 登录
  login: async function (data, config = {}) {
    let _data = { ...data };
    // if (process.env.TARO_ENV === "weapp") {
    //   const { code } = await Taro.login();
    //   _data.code = code;
    // }

    return Taro.request({
      url: api.login.LOGIN_PHONE,
      data: _data,
      method: "POST",
      header: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded"
      },
      ...config
    });
  }
};
