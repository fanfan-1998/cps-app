/*
 * @Author: chenlei
 * @Date: 2021-08-17 14:50:10
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-15 11:18:00
 * @Description:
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
  APPLY_CERT: "/crm-cps-mobile/v1/zhangfangyun/fadadaAccount/applyCertByCurrentUser",
  /** 红包提现规则 */
  DESCRIPTION: "/crm-cps-mobile/v1/redPacket/config/findAll"
}
