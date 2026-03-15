/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-17 15:11:57
 * @Description: file content
 */
import Vue from "vue";
import Vuex from "vuex";
import app from "./modules/app";
import dict from "./modules/dict";
import cart from "./modules/cart";
import address from "./modules/address";
import Taro from "@tarojs/taro";
// const wx = require("weixin-js-sdk");

Vue.use(Vuex);

const myPlugin = store => {
  store.subscribe(({ payload, type }, state) => {
    // 购物车本地缓存
    if (['addCart', 'deleteCart', 'setCarts'].includes(type)) {
      Taro.setStorageSync("carts", state.cart.carts);
      // window.localStorage.setItem('carts', JSON.stringify(state.cart.carts))
      // window?.parent?.localStorage && window.parent.localStorage.setItem('carts', JSON.stringify(state.cart.carts))
    }
    // 积分商城数据
    if (['setMallInfos'].includes(type)) {
      Taro.setStorageSync("mallInfos", state.app.mallInfos);
    }
    // 进入的方式
    if (['setEnterType'].includes(type)) {
      Taro.setStorageSync("enterType", state.enterType);
    }
  })
}
const store = new Vuex.Store({
  plugins: [myPlugin],
  state: {
    userInfo: Taro.getStorageSync("userInfo") || {},
    appType: 1, // 公众打开h5: 1;小程序跳h5: 2
    enterType: Taro.getStorageSync("enterType")  // 终端进入: terminal; 经销商进入: dealer
  },
  mutations: {
    login(state, dicts) {
      Taro.setStorageSync("userInfo", dicts);
      state.userInfo = dicts;
      wx.miniProgram && wx.miniProgram.postMessage({ data: dicts })
    },
    outLogin(state, _dicts) {
      Taro.removeStorageSync("userInfo");
      state.userInfo = {};
      wx.miniProgram && wx.miniProgram.postMessage({ data: {} })
    },
    setAppType(state, _dicts) {
      state.appType = _dicts || 1
    },
    setEnterType(state, enterType) {
      state.enterType = enterType;
    },
  },
  actions: {},
  getters: {},
  modules: {
    app,
    dict,
    cart,
    address
  }
});

export default store;
