/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-30 13:58:29
 * @Description: file content
 */

export default {
    state: {
      address: {}, // 地址信息
      addAddress: {
        isDefault: "0"
      }
    },
    getters: {

    },
    mutations: {
      // 地址保存信息
      addAddress(state, addAddress) {
        state.addAddress = { ...state.addAddress, ...addAddress };
      },
      initAddress(state) {
        state.addAddress = { isDefault: "0" };
      },
    },
    actions: {},
  };
