<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-04 17:27:14
 * @Description: 空白页
-->
<template>
  <view />
</template>
<script>
import Taro from "@tarojs/taro";
import { getUrlPrames, isEmpty } from "@/utils/common";

export default {
  name: "Blank",
  data() {
    return {};
  },
  created() {
    Taro.removeStorageSync("enterType");
    let _userInfo = Taro.getStorageSync("userInfo"),
      params = {};
    // if (getUrlPrames()?.userInfo) {
    //   userInfo = JSON.parse(decodeURIComponent(getUrlPrames()?.userInfo));
    //   if (!isEmpty(userInfo)) {
    //     this.$store.commit("login", userInfo);
    //   }
    // }
    if (getUrlPrames()?.params) {
      params = JSON.parse(decodeURIComponent(getUrlPrames()?.params));
    }
    const { type, path, userInfo, mallInfos } = params;
    console.log("web-view传递参数", params);
    this.$store.commit("setEnterType", type);
    if (userInfo?.userType === 'weapp') {
      _userInfo = userInfo;
      this.$store.commit("login", _userInfo);
      if (mallInfos) {
        this.$store.commit("setMallInfos", mallInfos);
      }
    }
    if (_userInfo) {
      Taro.reLaunch({
        url: isEmpty(path) ? "/pages/index/index" : path,
      });
    } else {
      Taro.reLaunch({
        url: "/pages/login/index",
      });
    }
  }
};
</script>
