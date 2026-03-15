/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:27:44
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-10-15 10:03:39
 * @Description: file content
 */
import Vue from "vue";
import Vuex from "vuex";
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
});

export default store;
