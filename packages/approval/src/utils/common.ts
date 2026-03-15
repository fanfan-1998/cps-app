/*
 * @Author: 李洋
 * @Date: 2021-08-06 14:29:30
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-14 11:14:07
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import lodash from "lodash";

const { getEnv, ENV_TYPE } = Taro;
const ENV = Taro.getEnv();

type ENVS = {
  isWEAPP: boolean;
  isALIPAY: boolean;
  isWEB: boolean;
};

const getEnvs = (): ENVS => {
  const env = getEnv();
  return {
    isWEAPP: env === ENV_TYPE.WEAPP,
    isALIPAY: env === ENV_TYPE.ALIPAY,
    isWEB: env === ENV_TYPE.WEB
  };
};

function getCompany() {
  let company = "px";
  if (process.env.TARO_ENV === "weapp") {
    company = "rpx";
  }
  return company;
}

/** 字段无数据返回-号*/
const getFieldValue = value => {
  if (value) {
    if (Object.keys(value).length) return value;
    return "-";
  } else {
    if (value === 0) return value;
    return "-";
  }
};
const setPrecision = (value, precision, isround) => {
  let _precision =
    typeof precision !== "undefined" && Number(precision)
      ? Number(precision)
      : 2;
  let _value = Number(value);
  if (typeof isround == "undefined") {
    return _value.toFixed(_precision);
  }
  return Math.round(
    (_value * Math.pow(10, _precision)) / Math.pow(10, _precision)
  ).toFixed(_precision);
};
/**
 * @description: 转化成 'key1=value1&key2=value2'
 */
const stringify = (obj: Object) => {
  let string = "";
  if (typeof obj === "object") {
    for (let key in obj) {
      string += `${key}=${obj[key]}&`;
    }
  }
  return string;
};

/**
 * @description: 开发环境获取小程序baseUrl
 */
const getBaseUrl = (url: string) => {
  let baseUrl = "";
  if (["development", "production"].includes(process.env.NODE_ENV)) {
    if (process.env.TARO_ENV === "weapp") {
      if (new RegExp("^/mdm/").test(url)) {
        baseUrl = "http://139.9.159.191:8086";
      }
      if (new RegExp("^/cps-mobile/").test(url)) {
        baseUrl = "http://139.9.159.191:8085";
      }
      if (new RegExp("^/upload/").test(url)) {
        baseUrl = "http://139.9.159.191:8084";
      }
    }
  }

  return baseUrl;
};

/**
 * @description: 获取url参数，有name返回当前值，没有则返回整个数据对象
 */
const getUrlPrames = (name?: string) => {
  const url = window?.location?.href || "";
  const obj = (url.match(/([^?=&]+)(=([^&]*))/g) || []).reduce(
    (a, v) => (
      (a[v.slice(0, v.indexOf('='))] = v.slice(v.indexOf('=') + 1)), a
    ),
    {}
  );
  return name ? obj[name] : obj;
};
/**
 * 获得目标对象的层级字段值
 * @param obj 对象
 * @param field 层级字段 . 分割
 */
function findValueByObj(obj: any, field: string) {
  return lodash.get(obj, field);
}
/**
 * 判断数据是否为空
 */
function isEmpty(value) {
  if (value && Object.keys(value).length) return false;
  return true;
}

/**
 * 截取年月日
 */
function ymdTime(str) {
  if (typeof str === "undefined" || str === "" || str === null) return "";
  let n = str.length;
  return str.substring(0, n - 9);
}

export {
  getEnvs,
  getCompany,
  getFieldValue,
  setPrecision,
  stringify,
  getBaseUrl,
  getUrlPrames,
  findValueByObj,
  isEmpty,
  ymdTime
};
