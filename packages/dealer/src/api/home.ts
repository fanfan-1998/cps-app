/*
 * @Author: yuanshengsong
 * @Date: 2021-09-07 09:33:44
 * @Last Modified by: yuanshengsong
 * @Last Modified time: 2021-09-09 18:10:14
 */
export default {
  /**获取首页汇总信息 */
  // SUMMARY: "/crm-cps-mobile/v1/mobile/rewardRelParticipator/findByCurrentUser",
  SUMMARY: "/crm-cps-mobile/v1/app/reward/getSumReward",
  /**获取首页汇总信息-箱盒 */
  SUMMARY_UNIT: "/crm-octm/v1/scanner/scanCodeCirculationMobileVo/findCountByCurrentUser",
  /**首页 扫码数据统计 入参：dateType  日期类型：月-month，季度-quarter，年-year */
  SCAN_DATA: "/crm-octm/v1/scanner/scanCodeCirculationMobileVo/findScanActionCountByDateTypeAndCurrentUser",

  /**获取首页扫码数据 */
  SCAN_SUMMARY: "/crm-cps-mobile/v1/mobile/scanCodeStandard/findScanCodeStandardVoByDateType",
  /**切换终端 */
  // SWITCHTERMINAL: "/mdm/mdmTerminalAppletLoginController/switchoverTerminal",
  /** 商品列表 */
  GOOODS_LIST: '/cps-mall/v2/commodity',
  /** 意见反馈列表 */
  FEEDBACK_GET: "/crm-cps-mobile/v1/customer/feedback/findByCondition",
  /** 意见反馈详情 */
  FEEDBACK_DETAIL: "/crm-cps-mobile/v1/customer/feedback",
  /** 意见反馈提交 */
  FEEDBACK_SUBMIT: "/crm-cps-mobile/v1/customer/feedback",
  /** 获取月度、季度、年度 */
  TIMELIST_GET: "/crm-cps-mobile/v1/quantify/task/scanCode/findScanCodeQuantityTaskVoList",
  /** 切换经销商 */
  SWITCHTERMINAL: '/crm-cps-mobile/v1/mdm/loginUser/handleChangeDealer'
}
