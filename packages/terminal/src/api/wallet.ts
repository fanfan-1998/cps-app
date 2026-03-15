/*
 * @Author: chenlei
 * @Date: 2021-08-17 14:50:10
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-18 11:12:33
 * @Description: 红包
 */
export default {
  /** 红包记录列表 */
  LIST: '/crm-cps-mobile/v1/redPacket/detail/findByParticipatorCodeAndCreateTimeAndType',
  /**红包首页 */
  HOME: "/crm-cps-mobile/v1/redPacket/custom/findByCurrentUser",
  /**判断是否能够提现 */
  CANTOWITHDRAWAL: "/crm-cps-mobile/v1/redPacket/rewardCashProcessVo/findByCurrentUser",
  /**终端/经销商红包提现 */
  WITHDRAWAL: "/crm-cps-mobile/v1/redPacket/rewardCashVo/withdraw",
  /**验证手机号 */
  REGISTER_PHONE: "/mdm/mdmUserRelWeChatController/bindUserWeChatVerificationPhone",
  /**服务合同 */
  CONTRACT: "/crm-cps-mobile/v1/zhangfangyun/contractSign/findByCurrentUser",
  /**获取异常 */
  APPLY_CERT: "/crm-cps-mobile/v1/zhangfangyun/fadadaAccount/applyCertByCurrentUser",
  /**重新认证 */
  UPDATE_VERIFYURL: "/crm-cps-mobile/v1/zhangfangyun/fadadaAccount/updateVerifyUrlByCurrentUser",
  /** 红包提现规则 */
  DESCRIPTION: "/crm-cps-mobile/v1/redPacket/config/findAll",
  // 统计接口
  // SUM_DATA: '/crm-cps-mobile/v1/scan/taskStatisticsVo/statisticsByCurrentUserStuMap',
  // SUM_DATA: '/crm-cps-mobile/v1/scan/taskStatisticsVo/statisticsRedPacketByMap',
  SUM_DATA: '/crm-cps-mobile/v1/redPacket/statistics/getAll',
  
  // 不同统计查询不同的红包明细
  GET_SUM_DETAIL: '/crm-cps-mobile/v1/scan/taskStatisticsVo/findDetailsByConditions',
  // 验证当前用户是否 绑定体现手机号
  VERIFY_BIND_MOBILE: '/crm-cps-mobile/v1/redPacket/custom/findByVerifyUser',
  // 发送验证码
  SEND_VERIFY_CODE: '/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendPhoneNormalSmsCode',
  // 验证 验证码是否正确
  VERIFY_CODE: '/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/checkVerificationCode',
  // 绑定手机号
  BIND_MOBILE: '/crm-cps-mobile/v1/redPacket/custom/updateVerifyPhone',
  
}
