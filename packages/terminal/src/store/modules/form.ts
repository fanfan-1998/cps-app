/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 11:35:14
 * @Description: file content
 */

export default {
  state: {
    feedbackForm: {} // 意见反馈表单
  },
  getters: {},
  mutations: {
    // 保存意见反馈信息
    setFeedbackForm(state, feedbackForm) {
        state.feedbackForm = { ...state.feedbackForm, ...feedbackForm };
    },
    // 初始化意见反馈信息
    initFeedbackForm(state) {
    state.feedbackForm = { };
    },
  },
  actions: {}
};
