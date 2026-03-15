/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-09 17:45:03
 * @Description: file content
 */
import Vue from "vue";
import Vuex from "vuex";
import app from "./modules/app";
import dict from "./modules/dict";
import Taro from "@tarojs/taro";
import modal from "./modules/modal";
import gift from "./modules/gift";
import cart from "mall-ui/srore/cart"; // 积分商城抽离的公共购物车模块

Vue.use(Vuex);
const myPlugin = store => {
  store.subscribe(({ payload, type }, state) => {
    // 用户信息
    if (['setUserInfo'].includes(type)) {
      Taro.setStorageSync("userInfo", state.userInfo);
    }
    // 积分商城数据
    if (['setMallInfos'].includes(type)) {
      Taro.setStorageSync("mallInfos", state.app.mallInfos);
    }
    // 扫码信息
    if (['setScanInfo', 'clearScanInfo'].includes(type)) {
      Taro.setStorageSync("scanInfo", state.app.scanInfo);
    }

    // 地址信息
    if (['setAddAddress', 'clearAddress'].includes(type)) {
      Taro.setStorageSync("address", state.app.address);
    }

    if (['setCount', 'clearCount'].includes(type)) {
      Taro.setStorageSync("count", state.count);
    }

    // 购物车本地缓存
    if (["addCart"].includes(type)) {
      Taro.setStorageSync("carts", state.cart.carts);
    }
  });
};
const store = new Vuex.Store({
  plugins: [myPlugin],
  state: {
    userInfo: Taro.getStorageSync("userInfo") || {},
    count: Taro.getStorageSync("count") || 0,
  },
  mutations: {
    setUserInfo(state, userInfo) {
      state.userInfo = userInfo;
    },
    setCount(state) {
      state.count = state.count + 1;
    },
    clearCount(state) {
      state.count = 0;
    },
  },
  actions: {},
  getters: {},
  modules: {
    app,
    dict,
    modal,
    gift,
    cart,
  },
});

export default store;
