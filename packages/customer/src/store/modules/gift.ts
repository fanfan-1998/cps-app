/*
 * @Author: 陈瑞豪
 * @Date: 2023-05-23 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2023-05-23 14:35:54
 * @Description: file content
 */

export default {
  state: {
    isModal: false, // 模态框状态
    addressInfo: {}, // 地址信息
    modalType: 0, // 模态框类型 0:新建 1:编辑 2:查看
  },
  getters: {},
  mutations: {
    // 领取卡券 打开
    openModal(state) {
      state.isModal = true;
    },
    // 领取卡券 关闭
    closeModal(state) {
      state.isModal = false;
    },
    // 设置地址信息
    setAddressInfo(state, data) {
      state.addressInfo = data;
    },
    // 设置模态框类型
    setModalType(state, data) {
      state.modalType = data;
    }



  },
  actions: {}
}
