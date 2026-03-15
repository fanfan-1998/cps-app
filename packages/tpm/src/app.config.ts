/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-28 17:58:40
 * @Description:
 */

export default {
  pages: [
    "pages/customer/index",//客户列表页面
    "pages/meet/index",//会议活动申请
    "pages/market/index",// 市场活动申请
    "pages/scan/index",//扫码页面
    // "pages/meet/index",//入口页面
    "pages/entry/index",//活动列表页面
    "pages/index/index",//活动任务页面
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "implement/index",//请假审批
        "sig_agreement/index",//陈列协议
        "data_collection/index",//数据采集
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
