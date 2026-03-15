/*
 * @Author: chenruihao
 * @Date: 2023-04-28 14:57:50
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-15 17:25:07
 * @Description:
 */
export default {
  /**查询当前用户的卡券 GET*/
  // Get_All_Coupon: "/cps-mobile/v1/signTaskActivity/signTaskActivity/findByMoblieConditions",
  Get_All_Coupon: "/crm-cps-mobile/v1/coupon/couponAward/findByConditions",
  /**领取卡券 path*/
  Claim_Card_Coupon: "/crm-cps-mobile/v1/coupon/couponAward",
  /**资源签收提交 GET*/
  Check_Coupon: "/crm-cps-mobile/v1/coupon/couponManage/findExchangeInfo",
  /* 中奖列表 GET*/
  GIFT_LIST: "/crm-cps-mobile/v1/mobile/rewardGiftInfoVo/findByConditions",
  /* 赠品奖励统计 GET*/
  GIFT_NUMBER: "/crm-cps-mobile/v1/gift/rewardGiftParticipatorVo/findCurrentUserStateCount",
  /**获取首页汇总信息 */
  SUMMARY: "/crm-cps-mobile/v1/mobile/rewardRelParticipator/findByCurrentUser",


  /* 出示核销码 */
  /* 出示核销码 */
  CREATE_QRCODE: "/crm-cps-mobile/v1/gift/rewardGiftInfo/findQRCode",
  /* 定时检查核销码状态 */
  CHECK_QRCODE: "/crm-cps-mobile/v1/gift/rewardGiftInfo/findStateById",


  // 线上邮寄 GET
  GET_USER_ADDRESS: "/crm-cps-mobile/v1/consumerReceiveAddress/findByCurrentUser",

  // 选择地址 POST
  SELECT_ADDRESS: "/crm-cps-mobile/v1/gift/rewardGiftReceiveAddress/create",


  //创建/修改/删除/用户收货地址接口
  // 创建请求方法：POST
  // 修改请求方法：Patch
  // 删除请求方法：Delete 传参：idList
  CHANGE_USER_ADDRESS: "/crm-cps-mobile/v1/consumerReceiveAddress",

  /* 获取门店列表 */
  GET_STOTE_LIST: "/crm-cps-mobile/v1/mobile/mdmTerminalVo/findByLngAndLat",
  
  // 邮寄签收
  GIFT_MAILING_CONFIRM: '/crm-cps-mobile/v1/mobile/rewardGiftInfoVo/confirmTakeDelivery',
};
