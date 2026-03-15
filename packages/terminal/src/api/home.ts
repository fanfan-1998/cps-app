/*
 * @Author: yuanshengsong
 * @Date: 2021-09-07 09:33:44
 * @Last Modified by: yuanshengsong
 * @Last Modified time: 2021-09-07 09:34:41
 */
export default {
  /**获取首页汇总信息 */
  // SUMMARY: "/crm-cps-mobile/v1/mobile/rewardRelParticipator/findByCurrentUser",
  SUMMARY: "/crm-cps-mobile/v1/app/reward/getSumReward",
  /**获取首页汇总信息-箱盒 */
  SUMMARY_UNIT: "/crm-octm/v1/scanner/scanCodeCirculationMobileVo/findCountByCurrentUser",
  /**查询终端本月销量目标和达成率 */
  SCANTARGET: "/crm-cps-mobile/v1/mobile/scanCodeRecordReport/findScanTargetAndReach",
  /**切换终端 */
  // SWITCHTERMINAL:"/mdm/mdmTerminalAppletLoginController/switchoverTerminal",
  SWITCHTERMINAL: "/crm-cps-mobile/v1/mdm/loginUser/handleChangeTerminal",
  /** 商品列表 */
  GOOODS_LIST: '/cps-mall/v2/commodity',
  /** 意见反馈列表 */
  FEEDBACK_GET: "/crm-cps-mobile/v1/customer/feedback/findByCondition",
  /** 意见反馈详情 */
  FEEDBACK_DETAIL: "/crm-cps-mobile/v1/customer/feedback",
  /** 意见反馈提交 */
  FEEDBACK_SUBMIT: "/crm-cps-mobile/v1/customer/feedback",
  /** 获取月度、季度、年度 */
  TIMELIST_GET: "/crm-cps-mobile/v1/quantify/task/scanCode/findScanCodeQuantityTaskVoList"
}
