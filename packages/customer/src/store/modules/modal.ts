/*
 * @Author: 陈瑞豪
 * @Date: 2023-05-23 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2023-05-23 14:35:54
 * @Description: file content
 */

export default {
  state: {
    isCheckOpened: false, // 查看卡券状态
    isGetOpened: false, // 领取卡券状态
    checkCouponObj: {}, // 查看卡券对象
    getCoupon: {}, // 领取卡券数据源对象
    serial: 0, // 页面数据

  },
  getters: {},
  mutations: {
    // 查看卡券 打开
    openCheckOpened(state) {
      state.isCheckOpened = true;
    },
    // 查看卡券 关闭
    closeCheckOpened(state) {
      state.isCheckOpened = false;
    },
    // 领取卡券 打开
    openGetOpened(state) {
      state.isGetOpened = true;
    },
    // 领取卡券 关闭
    closeGetOpened(state) {
      state.isGetOpened = false;
    },
    // 查看卡券对象
    setCheckCouponObj(state, obj) {
      state.checkCouponObj = obj;
    },
    // 领取卡券数据源对象
    setGetCoupon(state, obj) {
      state.getCoupon = obj;
    },
    // 修改页码数据
    setSerial(state, data) {
      state.serial = data;
    },


  },
  actions: {}
}
