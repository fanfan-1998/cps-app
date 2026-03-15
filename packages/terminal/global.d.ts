/*
 * @Author: chenlei
 * @Date: 2021-09-03 14:18:14
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-28 20:07:12
 * @Description:
 */
declare module "*.png";
declare module "*.gif";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.svg";
declare module "*.css";
declare module "*.less";
declare module "*.scss";
declare module "*.sass";
declare module "*.styl";

// @ts-ignore
declare const process: {
  env: {
    TARO_ENV: 'weapp' | 'swan' | 'alipay' | 'h5' | 'rn' | 'tt' | 'quickapp' | 'qq' | 'jd';
    [key: string]: any;
  }
}

interface Window  {
  __wxjs_environment: any;
}

