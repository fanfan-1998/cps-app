/*
 * @Author: your name
 * @Date: 2021-09-15 13:42:40
 * @LastEditTime: 2021-09-23 17:25:16
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/mall/src/store/modules/cart.ts
 */
/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-14 12:35:57
 * @Description: file content
 */

import { isEmpty } from "@/utils/common";
import Taro from "@tarojs/taro";
export default {
  
  state: {
    carts: Taro.getStorageSync("carts") || []
  },
  getters: {
    // 获取全选状态
    allChoose: state => id => {
      if (isEmpty(state.carts)) {
        return false;
      }
      return state.carts.every(v => v.isChoose === true);
    },
    // 获取已经选中的个数
    chooseNum: state => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      return state.carts.filter(v => v.isChoose === true).length;
    },
    // 获取所有个数
    allNum: state => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      return state.carts.reduce((a, b) => a + (b.nums ?? 0), 0);
    },
    // 获取合计积分
    integral: state => {
      let adllintegral = 0;
      state.carts.forEach(element => {
        adllintegral += element.isChoose ? element.totalIntegral : 0;
      });
      return adllintegral;
    },
    // 获取合计积分
    goodsNum: state => {
      let goodsNum = 0;
      state.carts.forEach(element => {
        goodsNum += element.isChoose ? element.nums : 0;
      });
      return goodsNum;
    },
    // 获取已经选中的个数
    chooseGoods: state => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      return state.carts.filter(v => v.isChoose === true);
    },
  },
  mutations: {
    // 加入购物车
    addCart(state, cartItem) {
      let carts = JSON.parse(JSON.stringify(state.carts));
      // title: 商品标题; isChoose: 是否选中; nums: 数量; integral: 积分; imagePath: 展示图片
      const _cart = {
        ...cartItem,
        title: cartItem.title || cartItem.mame,
        isChoose: cartItem.isChoose ?? false,
        nums: Number(cartItem.nums ?? 1),
        integral: Number(cartItem.integral || 0),
        imagePath: cartItem.imagePath || ''
      };
      // 所添加商品是否存在
      const isYou = state.carts.some(v => v.id === cartItem.id);
      if (isYou) {
        carts = carts.map(v => {
          if (v.id === cartItem.id) {
            v.nums = v.nums ?? 1;
            v.nums += 1;
          }
          return v;
        });
      } else {
        carts = [...carts, _cart];
      }
      // 积分处理
      carts.forEach((v) => {
        v.totalIntegral = v.nums * v.integral;
        return v;
      })
      console.log('>>>>>>', carts)
      state.carts = carts;
    },
    deleteCart(state) {
      const ids = state.carts.filter(v => v.isChoose === true).map(v => v.id);
      const _cart = state.carts.filter(v => !ids.includes(v.id));
      state.carts = [..._cart];
    },
    setCarts(state, data) {
      const _data = data || [];
      // 积分处理
      _data.forEach((v) => {
        v.totalIntegral = v.nums * v.integral;
        return v;
      })
      state.carts = _data;
    }
  },
  actions: {}
};
