/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-29 15:42:09
 * @Description:
 */

export default {
  pages: [
    "pages/blank/index", // 空白页
    "pages/login/index",
    "pages/index/index",
    "pages/error/index"
  ],
  subpackages: [
    {
      root: "views",
      pages: [
        "demo/index",
        "address/index",//收货地址管理
        "deliveryinfo/index",//查看收货地址
        "details/index",//商品详情
        "location/index", // 定位地址
        "confirm/index",//兑换确认
        "result/index",//兑换结果
        "car/index",//购物车
        "integrals/index", // 积分明细
        "integralRecord/index"//积分兑换记录
      ]
    }
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#0e5dc3",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
    navigationStyle: "custom"
  }
};
