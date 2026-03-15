/*
 * @Author: liyang
 * @Date: 2021-08-21 11:09:28
 * @LastEditTime: 2021-12-06 20:29:45
 * @LastEditors: liyang
 * @Description: 数据字典
 * @FilePath: /cps-h5/packages/terminal/src/store/data/index.ts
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
    { label: "跨客户扫码异常！", value: "4" },
    { label: "未签署该码对应的物料所绑定的分利协议!", value: "11"},
    { label: "终端已入库此商品码，无法入库!", value: "12"},
    { label: "此商品码尚未入库!", value: "15"}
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
  BindStatus: [
    { label: "绑定", value: '0' },
    { label: "不绑定", value: '1' }
  ],
  reviewStatus:[
    { label: "待审核", value: '1' },
    { label: "通过", value: '2' },
    { label: "驳回", value: '3' }
  ],
    // 协议状态：0-未开始， 1-进行中，2-已结束，3-已终止
  AgreementStatus: [
    { label: "未开始", value: 0 },
    { label: "进行中", value: 1 },
    { label: "已结束", value: 2 },
    { label: "已终止", value: 3 }
  ],
  // 签署状态：0-待签署 1-签署中，2-已签署
  signStatus: [
    { label: "待签署", value: 0 },
    { label: "签署中", value: 1 },
    { label: "已签署", value: 2 }
  ],
  // 商品类型
  goodsTypes: [
    { label: "实物商品", value: 0 },
    { label: "虚拟商品", value: 1 },
    { label: "红包商品", value: 2 },
    { label: "费用商品", value: 3 }
  ],
  // 扫码场景
  scanSceneTypes: [
    { label: "入库", value: '1' },
    { label: "开单", value: '2'},
    { label: "抽奖", value: '3' },
    { label: "出库", value: '4' }
  ]
};
