/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-29 21:52:34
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
    userInfo:  {}
  },
  mutations: {
    login(state, res) {
      // Taro.setStorageSync("userInfo", res);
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
