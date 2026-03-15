/*
 * @Author: 李洋
 * @Date: 2021-08-09 13:54:02
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-17 11:10:18
 * @Description: 请求
 */
import Taro from "@tarojs/taro";
import api from "../api";
import { getBaseUrl } from "./common";
import showModal from "./showModal";
const wx = require("weixin-js-sdk");
const cpsRequest = {
  request: function({ url, method, data = {}, config = {
  }, oauth2 = true }) {
    console.log('请求config', config)
    return new Promise(async (resolve, reject) => {
      await Taro.showLoading({ title: "加载中..." });
      const userJwt = Taro.getStorageSync("userJwt") || {}
      if(userJwt.loginUserToken) {
        const header = config?.header || {};
        config.header = {
          // loginUserToken: userJwt.loginUserToken,
          ...header,
          jwt: userJwt.loginUserToken
        }
      }
      const _result = await Taro.request({
        url: getBaseUrl(url) + url,
        method,
        data,
        credentials: 'same-origin',
        ...config
      });
      console.log("_result>>>",_result);

      await Taro.hideLoading();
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
        const { code, result, message, errorMsg, success, data } = _result.data;
        if(success && !code) {
          resolve(data)
        }
        if (code === 200) {
          resolve(result || result === 0 || result === false ? result : true);
        } else {
          resolve(false);
          if(code === 401 || code === 601) {
            //无刷新token接口，目前只能退出登陆
            showModal({
              title: '提示',
              content: '登陆已失效请退出登陆！',
              onOk: () => {
                Taro.removeStorageSync("userJwt");
                wx.miniProgram && wx.miniProgram.postMessage({ data: {} })
                // Taro.redirectTo({
                //   url: '/pages/login/index',
                // });
              }
            })
          } else {
            if (message || errorMsg) {
              Taro.showToast({
                title: String(message || errorMsg),
                icon: "none",
                duration: 3000
              });
            }
          }
        }
      } else {
        reject({
          code: "9999",
          message: "服务端出错",
          data: {}
        });
      }
    });
  },
  // 获取token
  getToken: async function() {
    const userName = Taro.getStorageSync("userName")
    const result = await Taro.request({
      url: api.home.LOGIN_GET,
      method: "GET",
      data: { userName }
    });
    Taro.setStorageSync("token", result.data.data.token);
  }
};

export default {
  get(url, data = {} , config = {}) {
    return cpsRequest.request({ url, method: "GET", data, config });
  },
  post(url, data = {}, config = {}) {
    return cpsRequest.request({ url, method: "POST", data, config });
  },
  patch(url, data, config = {}){
    return cpsRequest.request({ url, method: "PATCH", data, config });
  },
  upload(params) {
    return Taro.uploadFile({
      ...params
    })
  },
  // 登录
  login: async function(data, config = {}) {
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
