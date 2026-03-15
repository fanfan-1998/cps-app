/*
 * @Author: Tang Hao
 * @Date: 2023-12-15 16:14:34
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-18 15:02:58
 * @Description: 导出积分商城的 公用组件
 */
// 积分商城接口API
import mall from './api/mall'
// 积分商城列表组件
import IntegralGoodsList from './components/integral-goods-list'
// 积分商城列表页面 组件
import MallListPage from './pages/mall'
// 积分商城收货地址页面
import MallAddressPage from './pages/address'
// 积分商城兑换确认页面
import MallProductConfirmPage from './pages/product-confirm'
// 积分商城 商品详情页面
import MallProductDetailPage from './pages/product-detail'
// 积分商城 兑换历史记录
import MallRecordsListPage from './pages/records-list'
// 积分商城 兑换历史详情
import MallRecordsDetailPage from './pages/records-detail'
// 积分商城购物车页面
import MallShoppingCarPage from './pages/shopping-car'
// 积分商城兑换成功页面
import MallSuccessPage from './pages/success'

export {
  mall,
  IntegralGoodsList,
  MallListPage,
  MallAddressPage,
  MallProductConfirmPage,
  MallProductDetailPage,
  MallRecordsListPage,
  MallRecordsDetailPage,
  MallShoppingCarPage,
  MallSuccessPage
}