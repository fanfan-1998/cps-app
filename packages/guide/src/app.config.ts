/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-26 10:31:53
 * @Description:
 */

export default {
  pages: [
    "pages/blank/index", // 空白页
    "pages/index/index",
    "pages/person/index",
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "login/index",
        // "index/index",
        "error/index",
        "forgotpassword/index", // 找回密码
        "setpassword/index", // 设置密码
        "register/index", // 新终端注册
        "scan/index", // 商品扫码
        "scan/scanrecord/index", // 扫码记录
        "scan/scantips/index", // 商品扫码提示页面
        "location/index", // 定位地址
        "agreement/index", // 分利协议管理
        "agreement/detail/index", // 协议详情
        "agreement/sign/index", // 分利协议签署
        "wallet/index", // 红包记录
        "wallet/detail/index", // 红包明细
        "wallet/withdrawal/index", // 红包余额提现
        "withdrawalrule/index", // 提现规则
        // "cost/index", // 费用页面
        // "cost/detail/index", // 费用明细
        // "cost/verify/index", // 核销明细
        // "integrals/index", // 积分明细
        "scan-list/index", // 首页扫码记录
        "scanrecord/index",
        // "agreement/sign/index",
        // "channel/index", // 选择渠道
        // "terminal-scanout/index", // 终端扫码出库
        // "terminal-detailed/index", // 终端清单
        "webview/index",
        "activity/index", // 活动管理
        "activity/detail/index", // 活动管理详情
        "scheduling/index", // 排班管理
        "scheduling/scheduling-list/index", // 排班列表
        "scheduling/scheduling-apply/index", // 排班申请
        "scheduling/scheduling-terminal/index", // 排班列表终端选择
        "invitationcode/index", // 邀请码
        "wallet/scantips/index", // 红包余额提现提示页面
        "customermanagement/index", // 客户管理
      ]
    }
  ],
  tabBar: {
    color: "#333",
    selectedColor: "#ff0000",
    backgroundColor: "#fff",
    borderStyle: "black",
    list: [
      {
        pagePath: "pages/index/index",
        text: "首页",
        iconPath: "./assets/images/home-dark.png",
        selectedIconPath: "./assets/images/home-light.png",
      },
      {
        pagePath:"pages/person/index",
        text: "个人中心",
        iconPath: "./assets/images/person-dark.png",
        selectedIconPath: "./assets/images/person-light.png",
      },
    ],
  },
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#0e5dc3",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
    navigationStyle: "custom"
  },
  lazyCodeLoading: 'requiredComponents' // 组件懒加载
};
