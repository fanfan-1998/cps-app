/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-11 16:42:49
 * @Description:
 */

export default {
  pages: [
    "pages/blank/index", // 空白页
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "login/index",
        "index/index",
        "error/index",
        "outPage/index",//外部页面跳转
        "useragreement/index", // 用户协议

        "forgotpassword/index", // 找回密码
        "setpassword/index", // 设置密码
        "register/index", // 新终端注册
        "scan/index", // 商品扫码
        "scan/scanrecord/index", // 扫码记录
        "scan/scantips/index", // 商品扫码提示页面
        "scan/outstorescantips/index", // 扫码出库提示页面
        "location/index", // 定位地址
        "agreement/index", // 分利协议管理
        "agreement/detail/index", // 协议详情
        "agreement/sign/index", // 分利协议签署
        "wallet/index", // 红包记录
        "wallet/detail/index", // 红包明细
        "wallet/withdrawal/index", // 红包余额提现
        "withdrawalrule/index", // 提现规则
        "cost/index", // 费用页面
        "cost/detail/index", // 费用明细
        "cost/verify/index", // 核销明细
        "integrals/index", // 积分明细
        "scan-list/index", // 首页扫码记录
        "scanrecord/index",
        "channel/index", // 选择渠道
        "terminal-scanout/index", // 终端扫码出库
        "terminal-detailed/index", // 终端清单
        "webview/index",
        "coupon/index", //卡券
        "scan/scan-information/index", // 商品扫码

        "integral-goods/shopping-car/index", // 积分商品 购物车
        "integral-goods/product-detail/index", // 积分商品 详情
        "integral-goods/product-confirm/index", // 积分商品 确认页面
        "integral-goods/success/index", // 积分商品 兑换成功
        "integral-goods/mall/index", // 积分商品 商城
        "integral-goods/records/index", // 积分商品 历史记录
        "integral-goods/address/index", // 积分商品 地址管理
        "integral-goods/records/detail/index", // 积分商品 历史记录-详情
        "scan/home/index", // 扫码选项页面
        "scan/blank/index", // 扫码空白页面
        "scan/multiple/index", // 连续扫码页面
      ]
    }
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#0e5dc3",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
    navigationStyle: "custom"
  },
  requiredPrivateInfos: [
    "getLocation",
    "chooseLocation",
    "onLocationChange",
    "startLocationUpdateBackground",
  ],
  permission: {
    "scope.userLocation": {
      "desc": "你的位置信息将用于小程序位置接口的效果展示"
    }
  },
  lazyCodeLoading: 'requiredComponents' // 组件懒加载
};
