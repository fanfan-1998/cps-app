/*
 * @Author: 陈瑞豪
 * @Date: 2023-05-06 14:58
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-15 16:43:17
 * @Description: 个人页面
 */
export default {
  /** 卡券 */
  Get_Coupon: "/crm-cps-mobile/v1/coupon/couponAwardParticipatorVo/findCurrentUserAwardCount",

  /** 红包 */
  Get_Red_Packet: "/crm-cps-mobile/v1/redPacket/custom/findRedPacketByCurrentUser",

  /** 积分 */
  Get_Curren: "/crm-cps-mobile/v1/integral/integral/findByCurrentUser"


};
