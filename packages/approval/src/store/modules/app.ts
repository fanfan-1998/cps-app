/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-14 12:35:57
 * @Description: file content
 */

export default {
  state: {
    location: {}, // 地址定位信息
  },
  getters: {

  },
  mutations: {
    // 地址定位信息
    setLocation(state, loca) {
      state.location = { ...state.location, ...loca };
    },
  },
  actions: {},
};
