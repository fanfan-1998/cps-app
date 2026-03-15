/*
 * @Author: your name
 * @Date: 2021-08-16 17:23:17
 * @LastEditTime: 2024-01-16 14:07:49
 * @LastEditors: Tang Hao
 * @Description: 商品扫码
 * @FilePath: /cps-h5/packages/customer/src/api/scan.ts
 */
export default {
  /** 扫码*/
  SCANCODE: "/cps-mobile/v1/barcode/scanCodeRecord",
  /** 中奖记录*/
  WIN_RECORD: "",
  /** 扫码记录*/
  SCAN_LIST: "",

  // 新增数据
  SCAN_ADD: "/crm-octm/v1/scanner/scanCodeRecord",
  // 查询奖励
  SCAN_CODE_REWARD: "/crm-cps-mobile/v1/app/reward/getSumReward",

  // 扫码活动查询
  FIND_SCAN_ACTIVITY_DETAUL:
    "/crm-cps-mobile/v1/app/reward/findTriggerActionRewardByRecordCode?recordCode=",

  // 扫码记录
  SCAN_CODE_RECORD: "/crm-octm/v1/app/scanner/scanCodeRecord/findByConditions",
  // 扫码记录详情
  SCAN_CODE_RECORD_DETAIL:
    "/crm-cps-mobile/v1/app/reward/getRecordRewardResult",
  // 开奖
  SCAN_REWARD: '/crm-cps-mobile/v1/scanActivity/scanActivityReward',

  // 抽奖活动-查询活动信息
  REWARD_ACTIVITY_GET_DETAIL: '/crm-cps/v1/lotteryActivity/lotteryActivity/findByActivityCodeStuMap',
  // 抽奖活动-开奖
  REWARD_ACTIVITY_OPEN: '/crm-cps-mobile/v1/lotteryActivity/lotteryActivity',
  // 新的扫码记录
  NEW_SCAN_LIST: '/crm-cps-mobile/v1/mobile/rewardInfoVo/findByConditions',

  // 二次验证
  SECOND_VERITY: '/crm-octm/v1/barcode/verify/barcodeSecondVerify'
};
