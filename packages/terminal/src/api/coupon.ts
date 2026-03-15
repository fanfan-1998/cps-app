/*
 * @Author: chenruihao
 * @Date: 2023-04-28 14:57:50
 * @LastEditors: chenruihao
 * @LastEditTime: 2023-04-28 14:57:50
 * @Description:
 */
export default {
  /**查询当前用户的卡券 GET*/
  // Get_All_Coupon: "/crm-cps-mobile/v1/signTaskActivity/signTaskActivity/findByMoblieConditions",
  Get_All_Coupon: "/crm-cps-mobile/v1/coupon/couponAward/findByConditions",
  /**领取卡券 path*/
  Claim_Card_Coupon: "/crm-cps-mobile/v1/coupon/couponAward",
  /**各状态卡券数量 get*/
  Counpon_Number: "/crm-cps-mobile/v1/coupon/couponAwardParticipatorVo/findCurrentUserStateCount",
  /**资源签收提交 GET*/
  Check_Coupon: "/crm-cps-mobile/v1/coupon/couponManage/findExchangeInfo"


}
