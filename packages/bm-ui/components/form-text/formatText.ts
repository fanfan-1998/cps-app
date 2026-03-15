/*
 * @Author: your name
 * @Date: 2021-08-25 10:41:18
 * @LastEditTime: 2021-08-25 11:04:49
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/src/components/form-text/formatText.ts
 */

import { transformMoney } from "../utils/tool";
import concatFunction from "../utils/concatFunction";
//是否需要进行组件格式化
function needDoOriginType(rule: any, { exit }) {
  if (!rule.originType) {
    exit();
  }
}
//金额组件回显处理
function moneyShow(rule: any, { exit }) {
  const { originType, value, props } = rule;
  if (originType !== "b-form-money") {
    return;
  }
  let newValue = transformMoney(value, true, props.precision || 2);
  exit({
    value: newValue
  });
}
/**
 * 合并规则信息
 */
function mergeRule(newRule, rule) {
  return { ...rule, ...newRule };
}
/**
 * text 格式化处理器
 */
export default concatFunction({
  callback: mergeRule,
  methods: [needDoOriginType, moneyShow]
});
