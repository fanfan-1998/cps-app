/*
 * @Author: chenlei
 * @Date: 2023-05-17 16:36:41
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-17 17:44:20
 * @Description:
 */
/// <reference types="@tarojs/taro" />

declare module '*.png';
declare module '*.gif';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
declare module '*.css';
declare module '*.less';
declare module '*.scss';
declare module '*.sass';
declare module '*.styl';

declare namespace NodeJS {
  interface ProcessEnv {
    TARO_ENV: 'weapp' | 'swan' | 'alipay' | 'h5' | 'rn' | 'tt' | 'quickapp' | 'qq' | 'jd'
  }
}

interface Window  {
  __wxjs_environment: any;
}

declare module '@tarojs/components' {
  export * from '@tarojs/components/types/index.vue3'
}
