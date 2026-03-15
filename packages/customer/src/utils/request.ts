/*
 * @Author: 李洋
 * @Date: 2021-08-09 13:54:02
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-17 13:56:24
 * @Description: 请求
 */
import Taro from "@tarojs/taro";
import request, { http } from "util";
import { login } from "../api";

const whiteList = ["/crm-cps-mobile/v1/rbac/login", '/crm-cps-mobile/v1/consumer/consumer/createConsumer'];

const beforeRequest = function (config) {
  const userJwt = Taro.getStorageSync("userJwt") || "";
  const userType = Taro.getStorageSync("userInfo").identityType || "";
  if (userJwt) {
    config.header = {
      ...config.header,
      jwt: whiteList.includes(config.url) ? "" : userJwt,
      userType: userType,
    };
  }
  config.credentials = "same-origin";
  config.isGo = true;
  return config;
};

const refreshLogin = function () {
  Taro.showLoading({
    title: "过期重新登录中...",
    mask: true,
  });
  Taro.login({}).then((response) => {
    const openId = response.code;
    request
      .form(
        login.LOGIN_API,
        {
          type: 7,
          checkCode: openId,
        },
        {},
        "consumer"
      )
      .then((response) => {
        Taro.hideLoading();
        const { jwt, account, identityType } = response;
        Taro.setStorageSync("userJwt", jwt);
        Taro.setStorageSync("userInfo", response);
        Taro.setStorageSync("userType", identityType);
        request
          .get(login.GET_USER_INFO + `?externalId=${account}`)
          .then((response) => {
            if (response) {
              Taro.setStorageSync("loginInfo", response);
            }
          });
      });
  });
};

const noErrorPath = [
  '/crm-cps-mobile/v1/lotteryActivity/lotteryActivity',
  '/crm-cps-mobile/v1/scanActivity/scanActivityReward',
  '/crm-cps-mobile/v1/coupon/couponAward'
]
const withoutErrorToast = function (config) {
  return noErrorPath.includes(config.url)
}

http.beforeRequest = beforeRequest;
http.refreshLogin = refreshLogin;
http.withoutErrorToast = withoutErrorToast;

export default request;
