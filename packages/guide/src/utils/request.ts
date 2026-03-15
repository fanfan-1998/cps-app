/*
 * @Author: 李洋
 * @Date: 2021-08-09 13:54:02
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-10 09:30:14
 * @Description: 请求
 */
import Taro from "@tarojs/taro";
import request, { http } from "util";
import { isEmpty } from "./common";

const beforeRequest = function (config) {
  const userInfo = Taro.getStorageSync("userInfo") || {};
  const { router } = Taro.getCurrentInstance();
  let path: any = window?.location?.pathname;
  if (process.env.TARO_ENV === "weapp") {
    path = router?.path;
  }
  // 检查用户是否已登录，若未登录则提示退出
  if (
    !['/guide/login',
      '/guide/blank',
      '/guide/forgotpassword',
      '/guide/setpassword',
      '/views/login/index',
      '/views/forgotpassword/index',
      '/views/setpassword/index',
      '/views/blank/index'].includes(path) && isEmpty(userInfo)
  ) {
    // Taro.showToast({
    //   title: "登陆已失效请重新登陆！",
    //   icon: "none",
    //   duration: 3000,
    // });
    // setTimeout(() => {
    //   Taro.removeStorageSync("userInfo");
    //   Taro.removeStorageSync("userJwt");
    //   wx.miniProgram && wx.miniProgram.postMessage({ data: {} });
    //   Taro.redirectTo({
    //     url: "/pages/login/index",
    //   });
    // }, 1500);
    config.isGo = false;
    return config
  }

  const userJwt = Taro.getStorageSync("userJwt") || '';
  const userType = Taro.getStorageSync("userType") || '';

  if (userJwt) {
    config.header = {
      ...config.header,
      jwt: userJwt,
      userType: userType
    };
  }
  config.credentials = 'same-origin';
  config.isGo = true;
  return config
}

http.beforeRequest = beforeRequest;

export default request
