/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-12 15:32:40
 * @Description: file content
 */
import Taro from "@tarojs/taro";
export default {
  state: {
    location: {}, // 地址定位信息
    product: [{ num: 222 }],//商品信息
    // 积分商城数据
    mallInfos: Taro.getStorageSync("mallInfos") || {
      integrals: { num: 0 }
    }
  },
  getters: {

  },
  mutations: {
    // 地址定位信息
    setLocation(state, loca) {
      state.location = { ...state.location, ...loca };
    },
    // 设置
    setProduct(state, productList) {
      state.product = productList || []
    },
    /**
     * @description: // 保存积分商城数据
     * @param mallInfos
     * { 
        integrals: {
          num: 0 // 积分
        }
      }
     */
    setMallInfos(state, mallInfos) {
      state.mallInfos = { ...state.mallInfos, ...mallInfos };
    },
  },
  actions: {},
};
