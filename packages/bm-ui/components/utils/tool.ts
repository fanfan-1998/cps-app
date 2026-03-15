/*
 * @Author: your name
 * @Date: 2021-08-25 10:54:01
 * @LastEditTime: 2021-08-25 10:55:44
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/src/components/utils/tool.ts
 */
import thousandSeparator, { setPrecision } from "./thousandSeparator";
/**
 * 金额数字 进行 精度转换  最小单位1000
 * computeNumber 处理几个数字计算的结果
 */
 export function transformMoney(
    value: any,
    _show?: boolean,
    precision: number = 2
  ) {
    return setPrecision(value, precision);
  }