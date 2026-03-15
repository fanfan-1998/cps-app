/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-13 10:32:59
 * @Description:
 */

export default {
  pages: [
    "pages/entry/index",//入口页面
    "pages/index/index",//待办、已办、已发等页面
    "pages/index/details/index",//待办、已办、已发详情页面
    "pages/error/index",
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "sfa-leave/index",//请假审批
        "travelReimbursement/index",//出差审批
        "repair-clock-in/index",//补打卡审批
        "sfa-overtime/index", // 加班审批
        "mdm-terminal/index", // 新增终端
        "mdm-terminal/next/index", // 终端采集
        "dealer/index",//新增经销商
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
