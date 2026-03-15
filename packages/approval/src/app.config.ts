/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-17 20:22:56
 * @Description:
 */

export default {
  pages: [
    "pages/index/index",
    "pages/error/index"
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "finished/index",//已办事项
        "schedule/index",//待办事项
        "send/index",//我的抄送
        "sent/index",//已发事项
        "submitApproval/index",//发起审批
        "travelReimbursement/index",//出差申请
        "schedule/details/index",//待办事项详情
        "finished/details/index",//已办事项详情
        "sent/details/index",//已发事项详情
        "send/details/index"//已发事项详情
      ]
    }
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#2e7bff",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
    // navigationStyle: "custom"
  }
};
