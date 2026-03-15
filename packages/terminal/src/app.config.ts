/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-06 14:42:51
 * @Description:
 */

export default {
  pages: [
    "pages/index/index",
    "pages/blank/index", // 空白页
    "pages/login/index",
    "pages/mine/index",

  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "error/index",
        "outPage/index", //外部页面跳转
        "forgotpassword/index", // 找回密码
        "setpassword/index", // 设置密码
        "register/index", // 新终端注册
        "feedback/index", // 意见反馈
        "useragreement/index", // 用户协议
        "scan-new/index", // 商品扫码
        "scan/index", // 商品扫码
        // "scan/scanrecord/index", // 扫码记录
        "scan-new/scanrecord/index", // 扫码记录
        // "scan/scantips/index", // 商品扫码提示页面
        "scan-new/scantips/index", // 商品扫码提示页面
        "location/index", // 定位地址
        "agreement/index", // 分利协议管理
        "agreement/detail/index", // 协议详情
        "agreement/sign/index", // 分利协议签署
        "wallet/index", // 红包
        "wallet/detail/index", // 红包明细
        "wallet/withdrawal/index", // 红包余额提现
        "wallet/scantips/index", // 红包余额提现提示页面
        "withdrawalrule/index", // 提现规则
        "cost/index", // 费用页面
        "cost/detail/index", // 费用明细
        "cost/verify/index", // 核销明细
        "integrals/index", // 积分明细
        "scan-list/index", // 首页扫码记录
        "goodsdisplay/index", // 商品陈列
        "goodsdisplay/details/index", // 商品陈列执行

        "feedback/detail/index", // 意见反馈详情
        "feedback/scantips/index", // 意见反馈提示页面
        "resources/index", // 资源签收
        "resources/confirm/index", // 资源签收确认页面
        "resource-payment/index",// 资源兑付
        "resource-payment/scanrecord/index", // 资源兑付-扫码记录
        "coupon/index", //卡券
        "webview/index",
        // "scan/scan-information/index", // 商品扫码
        "scan-new/scan-information/index", // 商品扫码
        // "scan/scanmiddlepage/index", // 扫码红包中转页面
        "scan-new/scanmiddlepage/index", // 扫码红包中转页面
        "sub-account/index", // 子账号
        "scan-new/home/index", // 扫码选项页面
        "scan-new/blank/index", // 扫码空白页面
        "scan-new/multiple/index", // 连续扫码页面
        "shop-assistant/index", // 店员管理
        "inventory/index", // 店员管理
        "redeem-prizes/record-list/index", // 兑奖记录
        "redeem-prizes/scan-code/index", // 扫码兑奖
        "register/page/completeInformation/index", // 新终端注册 - 资料完善
        "register/page/registerTerminal/index", // 新终端注册 - 列表
        "sales-return/detail/index", // 详情 - 退货
        "sales-return/finish/index", // 完成页 - 退货
        "sales-return/list/index", //  列表 - 退货
        "scan-code/index", // 扫码
        "scan-code-outbound/index", // 商品销售
        "scan-code-outbound/components/gift-input/index", // 赠品录入
        "scan-code-outbound/components/delivery-successful/index", // 扫码成功
        "scan-code-outbound/components/scan-code-details/index", // 扫码详情
        "scan-code-history/list/index", // 列表 - 扫码记录
        "productAllot/list/index", // 列表 - 商品调拨
        "productAllot/shop-nearby/index", // 附近门店列表 - 商品调拨
        "productAllot/finish/index", // 出库完成 - 商品调拨
        "productAllot/detail/index", // 列表 - 订单详情
        "productAllot/puts-in-storage-confirm/index",
        "scan-code-warehousing/list/index", // 列表 - 商品入库
        "scan-code-warehousing/detail/index", // 详情 - 商品入库
        "scan-code-warehousing/finish/index", // 完成 - 商品入库
        "scan-code-warehousing/finish-info/index", // 完成详情页 - 商品入库
        "scan-code-outbound-store/list/index", // 列表 - 商品销售
        "scan-code-outbound-store/finish/index", // 出库完成 - 商品销售
        "scan-code-outbound-store/finish-info/index", // 出库完成详情 - 商品销售
        "scan-code-outbound-store/document-closure/index", // 出库完成详情 - 单据关闭
        "scan-code-outbound-store/component/gift-input/index", // 零售退货-赠品
        "bluetooth/index", // 蓝牙列表
        "warehousing-entry/list/index", // 发货单列表
        "warehousing-entry/detail/index", // 发货单详情
        "warehousing-entry/goodsdetail/index", // 入库单--商品详情
      ]
    }, {
      root: "dms",
      pages: [
        "integral-goods/shopping-car/index", // 积分商品 购物车
        "integral-goods/product-detail/index", // 积分商品 详情
        "integral-goods/product-confirm/index", // 积分商品 确认页面
        "integral-goods/success/index", // 积分商品 兑换成功
        "integral-goods/mall/index", // 积分商品 商城
        "integral-goods/records/index", // 积分商品 历史记录
        "integral-goods/address/index", // 积分商品 地址管理
        "integral-goods/records/detail/index", // 积分商品 历史记录-详情
      ]
    }, {
      root: "cps",
      pages: [
        "supplier/index", // 选择供货商
        "belonging-company/index", // 选择供货商
        "shipping-list/index", // 选择发货单
        "shipping-list/delivery-order-product-info/index", // 发货单 商品详情列表
        "select-goods/index", // 选择商品/赠品
        "inventory-select/index", // 选择商品/库存调整
        "order-confirm/index", // 订单确认
        "sales-form/index", // 商品要货订单
        "sales-form/components/goods-list/index", // 商品要货-选择商品
        "inventory-adjustment/index", // 库存调整
        "inventory-details/index", // 库存流水明细详情
        "inventory-details-list/index", // 库存明细列表
        "inventory-flow-details/index", // 库存流水明细
        "order-detail/index", // 订单详情
        "order-successfully/index", // 下单成功
        "scanthe-codeadd/index", // 库存调整扫码添加
        "points-redemption/index", // 积分核销
        "points-redemption/list/index", // 积分核销列表
        "points-redemption/write-off-completed/index", // 核销结果
        "statistics-form/delivery-store/index", // 销售报表
        "statistics-form/member/index", // 人员报表
        "voucher-redemption/coupon-list/index", // 卡券列表
        "voucher-redemption/coupon-detail/index", // 卡券详情
        "gift-order/list/index", // 赠品订单 - 列表
        "gift-order/detail/index", // 赠品订单 - 详情
        "gift-order/scan-code/index", // 赠品订单 - 扫码
        "gift-order/delivery-successful/index", // 赠品订单 - 扫码成功
        "statistics-form-new/index", // 销售报表-新
        "statistics-form-new/statistic-detail/index", // 销售报表-日订单详情
        "member-inquiry-new/index", // 会员查询新
        "member-inquiry-new/member-detail/index", // 会员详情
        "stock-taking/list/index", // 库存盘点- 盘点单列表
        "stock-taking/product-stock-taking-list/index", // 库存盘点- 商品列表
        "stock-taking/list-detail/index", // 库存盘点- 详情信息
        "statistics-form/near-expiry/index", // 人员报表
      ]
    }
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
    navigationStyle: "custom"
  },
  tabBar: {
    "color": "#919191",
    "selectedColor": "#ca1119",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "./assets/images/index/tb1.png",
        "selectedIconPath": "./assets/images/index/tb1-sel.png"
      },
      {
        "pagePath": "pages/mine/index",
        "text": "我的",
        "iconPath": "./assets/images/index/tb2.png",
        "selectedIconPath": "./assets/images/index/tb2-sel.png"
      }
    ]
  },
  requiredPrivateInfos: [
    "chooseLocation",
    "getFuzzyLocation",
  ],
  permission: {
    "scope.userLocation": {
      "desc": "你的位置信息将用于小程序扫码应用场景"
    },
    "scope.userFuzzyLocation": {
      "desc": "你的位置信息将用于小程序扫码应用场景"
    }
  },
  "sdkConfigs": {
    "tencentmap": {
      "key": ""
    }
  },
  lazyCodeLoading: 'requiredComponents' // 组件懒加载
};
