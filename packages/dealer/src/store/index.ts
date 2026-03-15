/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-09 13:42:58
 * @Description: file content
 */
import Vue from "vue";
import Vuex from "vuex";
import app from "./modules/app";
import dict from "./modules/dict";
import Taro from "@tarojs/taro";
import modal from "./modules/modal";
import cart from "mall-ui/srore/cart"; // 积分商城抽离的公共购物车模块

// const wx = require("weixin-js-sdk");
Vue.use(Vuex);
const myPlugin = store => {
  store.subscribe(({ payload, type }, state) => {
    // 用户信息
    if (['login', 'setPublic'].includes(type)) {
      Taro.setStorageSync("userInfo", state.userInfo);
    }
    // 购物车本地缓存
    if (['addCart'].includes(type)) {
      Taro.setStorageSync("carts", state.cart.carts);
    }
    // 积分商城数据
    if(['setMallInfos'].includes(type)) {
      Taro.setStorageSync("mallInfos", state.app.mallInfos);
    }

    // 经销商信息
    if (['setTerminalVoItem'].includes(type)) {
      Taro.setStorageSync("dealerVoItem", state.dealerVoItem);
    }

    // 扫码信息
    if(['setScanResults', 'clearScanResults'].includes(type)) {
      Taro.setStorageSync("scanResults", state.app.scanResults);
    }
  })
}
const store = new Vuex.Store({
  plugins: [myPlugin],
  state: {
    userInfo: Taro.getStorageSync("userInfo") || {},
    appType: 1, // 公众打开h5: 1;小程序跳h5: 2
    dealerVoItem: Taro.getStorageSync("dealerVoItem") || {}, // 当前经销商信息
  },
  mutations: {
    login(state, dicts) {
      state.userInfo = dicts;
      wx.miniProgram && wx.miniProgram.postMessage({ data: dicts })
    },
    outLogin(state, _dicts) {
      Taro.removeStorageSync("isEndScan");
      Taro.removeStorageSync("userInfo");
      Taro.removeStorageSync("dealerVoItem");
      Taro.removeStorageSync("scanResults");
      Taro.removeStorageSync("mallInfos");
      state.userInfo = {};
      wx.miniProgram && wx.miniProgram.postMessage({ data: {} })
    },
    setAppType(state, _dicts) {
      state.appType = _dicts || 1
    },
    setTerminalVoItem(state, obj) {
      state.dealerVoItem = obj || {};
    },
    clearDealerVoItem(state) {
      Taro.removeStorageSync("dealerVoItem");
      state.dealerVoItem = {};
    },
    /**
    * @description: 设置openId,用户当前定位
    * @param {*} value
    * @param {*} field publicOpenId: 公众号接入openId; publicLocation: 用户当前定位; openId: 默认openId;
    */
    setPublic(state, { value, field }) {
      state.userInfo = { ...state.userInfo, [field]: value };
    },
  },
  actions: {},
  getters: {},
  modules: {
    app,
    dict,
    cart,
    modal
  }
});

export default store;
