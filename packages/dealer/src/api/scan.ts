/*
 * @Author: your name
 * @Date: 2021-08-16 17:23:17
 * @LastEditTime: 2023-06-02 14:38:08
 * @LastEditors: Tang Hao
 * @Description: 商品扫码
 * @FilePath: /cps-h5/src/api/scan.ts
 */
export default {
  /** 扫码*/
  SCANCODE: "/crm-octm/v1/scanner/scanCodeRecord",

  // 新增数据
  SCAN_ADD: "/crm-octm/v1/scanner/scanCodeRecord",
  /** 扫码展示*/
  // SCAN_EXHIBITION: "/crm-cps-mobile/v1/mobile/rewardRecordReportReport/findStatisticsByRecordCodes",
  SCAN_EXHIBITION: "/crm-cps-mobile/v1/mobile/rewardTypeStatistics/findByRecordCodes",
  /** 积分红包费用数据字典*/
  DICT_FINDREWARD: "/crm-cps-mobile/v1/reward/mount/findReward",
  /** 扫码分利规则*/
  SCAN_REWARDDATA: "/crm-cps-mobile/v1/agreement/reward/findPolicyRewardData",
  /** 扫码记录列表*/
  SCAN_LIST: "/crm-cps-mobile/v1/mobile/scanCodeRecordReport/findByConditions",
  /** 标箱转换*/
  // SCAN_SWITCH: "/crm-cps-mobile/v1/product/material/findStandardUnitByBarCodeAndBarCodeType",
  SCAN_SWITCH: "/crm-cps-mobile/v1/product/materialStandardUnit/findByBarCodes",
  /** 查询标箱转换描述*/
  SCAN_SWITCH_DESC: "/crm-cps-mobile/v1/product/materialStandardUnit/findAll",
  /** 获取全局jssdk配置*/
  SCAN_JSSDK: "/crm-cps-mobile/v1/wx/wxOpen/findWXJsConfig",
  /** 指定终端出库列表分页 */
  DEPOT_CHECKOUT_LIST: "/crm-mdm/v1/terminal/report/findByRelaCurTerminalDto",
  // /** 指定终端出库列表分页 */
  // DEPOT_CHECKOUT_LIST: "/crm-cps-mobile/v1/participator/terminal/findByConditions",
  /** 获取全局jssdk配置*/
  SCAN_RECORD: "/crm-cps-mobile/v1/mobile/scanCodeMaterialVo/findByRecordCodes",

  /** 入库扫码后续 商品商品返利*/
  SCAN_REBATE: "/crm-cps-mobile/v1/app/reward/getSumReward",
  /** 入库扫码后续 箱码信息*/
  SCAN_CASE: "/crm-octm/v1/scanner/scanCodeCirculationMobileVo/findCountByCurrentUser",

  // 扫码记录
  SCAN_CODE_RECORD: '/crm-octm/v1/app/scanner/scanCodeRecord/findByConditions',
  // 扫码记录详情
  SCAN_CODE_RECORD_DETAIL: '/crm-cps-mobile/v1/app/reward/getRecordRewardResult',

  // 查询奖励
  SCAN_CODE_REWARD: "/crm-cps-mobile/v1/app/reward/getSumReward",

};
