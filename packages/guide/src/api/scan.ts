/*
 * @Author: your name
 * @Date: 2021-08-16 17:23:17
 * @LastEditTime: 2023-06-19 14:37:48
 * @LastEditors: Tang Hao
 * @Description: 商品扫码
 * @FilePath: /cps-h5/src/api/scan.ts
 */
export default {
  /** 扫码*/
  SCANCODE: "/cps-mobile/v1/barcode/scanCodeRecord",
  /** 扫码展示*/ 
  // SCAN_EXHIBITION: "/cps-mobile/v1/mobile/rewardRecordReportReport/findStatisticsByRecordCodes",
  SCAN_EXHIBITION: "/cps-mobile/v1/mobile/rewardTypeStatistics/findByRecordCodes",
  /** 积分红包费用数据字典*/
  DICT_FINDREWARD: "/cps-mobile/v1/reward/mount/findReward",
  /** 扫码分利规则*/
  SCAN_REWARDDATA: "/cps-mobile/v1/agreement/reward/findPolicyRewardData",
  /** 扫码记录列表*/
  SCAN_LIST: "/cps-mobile/v1/mobile/scanCodeRecordReport/findByConditions",
  /** 标箱转换*/
  // SCAN_SWITCH: "/cps-mobile/v1/product/material/findStandardUnitByBarCodeAndBarCodeType",
  SCAN_SWITCH: "/cps-mobile/v1/product/materialStandardUnit/findByBarCodes",
  /** 查询标箱转换描述*/
  SCAN_SWITCH_DESC: "/cps-mobile/v1/product/materialStandardUnit/findAll",
  /** 获取全局jssdk配置*/
  SCAN_JSSDK: "/cps-mobile/v1/wx/wxOpen/findWXJsConfig",
  /** 指定终端出库列表分页 */
  DEPOT_CHECKOUT_LIST: "/cps-mobile/v1/participator/terminal/findByConditions",
  /** 获取全局jssdk配置*/
  SCAN_RECORD: "/cps-mobile/v1/mobile/scanCodeMaterialVo/findByRecordCodes",

  // 查询奖励
  SCAN_CODE_REWARD: "/crm-cps-mobile/v1/app/reward/getSumReward",
  // 今日收益
  TODAT_REWARD: "/crm-cps-mobile/v1/app/reward/findTodayReward",
};
