/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-09 17:41:25
 * @Description:
 */

export default {
  pages: [
    "pages/index/index",
    "pages/blank/index",
    "pages/scanBlank/index",
    "pages/error/index",
    "pages/person/index",
    "pages/outPage/index", // 外部页面跳转
    "pages/person/userInfoSetting/index", // 个人信息设置
    "pages/mall/index", // 积分商城
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "records/index", // 中奖记录
        "address/index", // 地址
        "location/index", // 定位地址
        "winrecord/index", // 中奖记录
        "integraldetails/index", // 积分明细
        "bonus/index", // 中奖领红包
        "giftrecord/index", // 赠品记录
        "coupon/index", //卡券
        "gift/index", // 赠品
        "gift/checkCode/index", // 展示核销码
        "gift/mailing/index", // 线上邮寄
        "accessorystores/index", // 附件门店
        "scan/scantips/index", // 商品扫码提示页面
        "integrals/index", // 积分明细
        "wallet/index", // 红包记录
        "wallet/detail/index", // 红包明细
        "wallet/withdrawal/index", // 红包余额提现
        "wallet/scantips/index", // 红包余额提现
        "useragreement/index", // 用户协议

        "activity/redpacket/index", // 抽奖活动 - 红包抽奖
        "activity/turntable/index", // 抽奖活动 - 转盘抽奖
        "scanlist/index", // 扫码记录
        "activity/redpacketAgreement/index", // 抽奖活动 - 红包抽奖
        "activity/luckydraw/index", // 抽奖活动 - 九宫格抽奖

        "integral-goods/shopping-car/index", // 积分商品 购物车
        "integral-goods/product-detail/index", // 积分商品 详情
        "integral-goods/product-confirm/index", // 积分商品 确认页面
        "integral-goods/success/index", // 积分商品 兑换成功
        "integral-goods/records/index", // 积分商品 历史记录
        "integral-goods/address/index", // 积分商品 地址管理
        "integral-goods/records/detail/index", // 积分商品 历史记录-详情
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
      // 2023-6-1 隐藏功能
      // {
      //   pagePath: "pages/blank/index",
      //   text: "分类",
      //   iconPath: "./assets/images/classify-dark.png",
      //   selectedIconPath: "./assets/images/classify-light.png",
      // },
      {
        pagePath: "pages/scanBlank/index",
        text: "扫码",
        iconPath: "./assets/images/sweep-dark.png",
        selectedIconPath: "./assets/images/sweep-light.png",
      },
      {
        pagePath: "pages/mall/index",
        text: "商城",
        iconPath: "./assets/images/mall-dark.png",
        selectedIconPath: "./assets/images/mall-light.png",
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
  requiredPrivateInfos: [
    "getLocation",
    "onLocationChange",
    "startLocationUpdateBackground",
    "chooseLocation",
  ],
  permission: {
    "scope.userLocation": {
      "desc": "你的位置信息将用于小程序位置接口的效果展示"
    }
  },
  lazyCodeLoading: 'requiredComponents' // 组件懒加载
};
