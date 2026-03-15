/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-17 14:04:30
 * @Description: file content
 */
import Taro from "@tarojs/taro";

export default {
  state: {
    displayDetail: {}
  },
  getters: {},
  mutations: {
    // 存储陈列协议详情
    setGoodsDisplayDetail(state, data) {
      state.displayDetail = data
    },
  },
  actions: {},
};
