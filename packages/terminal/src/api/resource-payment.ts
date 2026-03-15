/*
 * @Author: Chenruihao
 * @Date: 2023-05-10 09:59:59
 * @LastEditTime: 2023-05-10 09:59:59
 * @LastEditors: Chenruihao
 * @Description: 扫码
 * @FilePath: /cps-h5/packages/terminal/src/api/scan.ts
 */
export default {
  /** 扫码结果分析*/
  SCAN_RESULT: "/crm-cps-mobile/v1/gift/rewardGiftInfo/findByScanQRCode",
  /** 扫码记录列表*/
  SCAN_LIST: "/crm-cps-mobile/v1/gift/rewardGiftCash/findByConditions",
  /** 生成二维码*/
  CREATE_QRCODE: "/crm-cps-mobile/v1/gift/rewardGiftInfo/createQRCode",
  

  // 兑付-出库
  PAYMENT_SCAN_OUT: '/crm-cps-mobile/v1/gift/rewardGiftCash'
};
