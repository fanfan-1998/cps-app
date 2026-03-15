/*
 * @Author: liyang
 * @Date: 2021-08-21 11:09:28
 * @LastEditTime: 2021-11-17 11:23:27
 * @LastEditors: Please set LastEditors
 * @Description: 数据字典
 * @FilePath: /cps-h5/src/store/data/index.ts
 */
/**
 * @description: 颜色类型
 * @param {colorType}: default | orange | green | red | blue | base
 */
export default {
  // 扫码状态
  scanCodeException: [
    { label: "无", value: "0" },
    { label: "重复扫码", value: "1" },
    { label: "已扫过箱码，对应的盒码作废！", value: "2" },
    { label: "已扫过盒码，对应的箱码作废！", value: "3" },
    { label: "跨客户扫码异常！", value: "4" }
  ],
  // 陈列任务状态
  displayTaskStatus: [
    { label: "待执行", value: 0, colorType: "red" },
    { label: "审核通过", value: 1, colorType: "base" },
    { label: "审核不通过", value: 2, colorType: "red" }
  ],
  // 码类型：1-箱码，2-盒码，3-盖内码
  barCodeTypes: [
    { label: "箱码", value: 1 },
    { label: "盒码", value: 2 },
    { label: "盖内码", value: 3 }
  ],
  // 录入类型：1-手动，2-扫码录入
  enterTypes: [
    { label: "手动录入", value: 1 },
    { label: "扫码录入", value: 2 }
  ],
  // 扫码类型：1-商品扫码入库，2-开单，3-抽奖
  scanTypes: [
    { label: "商品扫码入库", value: 1 },
    { label: "开单", value: 2 },
    { label: "抽奖", value: 3 }
  ],
  // 商品类型
  goodsTypes: [
    { label: "实物商品", value: 0 },
    { label: "虚拟商品", value: 1 },
    { label: "红包商品", value: 2 },
    { label: "费用商品", value: 3 }
  ]
};
