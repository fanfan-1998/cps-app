/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-21 11:12:48
 * @Description: file content
 */
import Vue from "vue";
import Vuex from "vuex";
import app from "./modules/app";
import dict from "./modules/dict";
import Taro from "@tarojs/taro";
Vue.use(Vuex);
const store = new Vuex.Store({
  state: {
    userInfo: Taro.getStorageSync("userInfo") || {}
  },
  mutations: {
    login(state, res) {
      Taro.setStorageSync("userInfo", res);
      state.userInfo = res;
    },
  },
  actions: {

  },
  getters: {},
  modules: {
    app,
    dict
  }
});

export default store;
