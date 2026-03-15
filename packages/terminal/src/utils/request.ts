/*
 * @Author: Tang Hao
 * @Date: 2023-05-17 10:40:42
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-09-19 11:29:42
 * @Description:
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
    ![
      '/terminal/login',
      "/terminal/blank",
      "/terminal/register",
      "/terminal/forgotpassword",
      "/terminal/setpassword",
      "/pages/login/index",
      "/pages/blank/index",
      "/views/forgotpassword/index",
      "/views/setpassword/index",
      "/views/register/index",
    ].includes(path) && isEmpty(userInfo)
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

  const whiteList = [
    '/crm-cps-mobile/v1/participator/terminal/validate',
    '/crm-cps-mobile/v1/participator/terminal/push',
    '/crm-mdm/v1/org/orgTree/findByOrgNameStruTree',
    'crm-mdm/v1/customerOrg/tree',
  ]
  const userJwt = Taro.getStorageSync("userJwt") || '';
  const userType = Taro.getStorageSync("userType") || '';
  if (userJwt) {
    config.header = {
      ...config.header,
      jwt: whiteList.includes(config.url) ? null : userJwt,
      userType: userType
    };
  }
  config.isGo = true;
  return config
}

http.beforeRequest = beforeRequest;

export default request
