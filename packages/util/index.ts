/*
 * @Author: Tang Hao
 * @Date: 2023-11-23 17:30:28
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-15 17:15:55
 * @Description: 
 */
import request, { http } from "./request";
import getBaseUrl from './config'

/**
 * 判断数据是否为空
 */
 function isEmpty(value) {
  if (value && Object.keys(value).length) return false;
  return true;
}

export { http, getBaseUrl, isEmpty }
export default request