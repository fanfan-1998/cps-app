/*
 * @Author: chenlei
 * @Date: 2021-08-17 14:50:10
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-12 10:41:50
 * @Description: 红包
 */
export default {
  // 商品列表
  GOODS_LIST: '/crm-mall/v1/goods/goods/findByConditionsFromApplet',
  // 积分商品 详情
  GET_GOODS_DETAIL: '/crm-mall/v1/goods/goods/findDetailById',
  // 产品层级
  PRODUCT_LEVEL: '/crm-mall/v1/goodsLevel/lazyTree',
  

  // 购物车列表
  SHOPPING_CAR_LIST: '/crm-mall/v1/order/orderCart/findByOrderCartCustomerDto',
  // 添加购物车
  ADD_SHOPPING_CAR: '/crm-mall/v1/order/orderCart/addBatch',
  // 删除购物车
  DEL_SHOPPING_CAR: '/crm-mall/v1/order/orderCart/deleteBatch',
  // 修改购物车商品数量
  MODIFY_CAR_NUMBER: '/crm-mall/v1/order/orderCart/updateQuantityTurnPatch',
  // 提交订单
  SUBMIT_MALL_ORDER: '/crm-mall/v1/order/order/create',
  // 兑换记录
  CASH_ORDER_RECORD: '/crm-mall/v1/order/order/findByConditions',
  // 签收
  SIGN_FOR_GOODS: '/crm-mall/v1/order/order/toBatchReceived',
  

  // 用户收货地址列表
  USER_ADDRESS_LIST: '/crm-mall/v1/orderAddress/orderAddress/findCustomerAddressByCurrentCustomer',
  // 新增收货地址
  ADD_USER_ADDRESS: '/crm-mall/v1/customerAddress/customerAddress/create',
  // 编辑收货地址
  EDIT_USER_ADDRESS: '/crm-mall/v1/customerAddress/customerAddress/update',
  // 删除收货地址
  DELETE_USER_ADDRESS: '/crm-mall/v1/customerAddress/customerAddress/deleteBatch',
}
