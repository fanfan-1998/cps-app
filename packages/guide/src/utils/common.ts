/*
 * @Author: 李洋
 * @Date: 2021-08-06 14:29:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-17 09:16:35
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "./request";
import { login } from "../api";
import CryptoJS from "crypto-js";
const { getEnv, ENV_TYPE } = Taro;
import { getBaseUrl } from 'util'

type ENVS = {
  isWEAPP: boolean;
  isALIPAY: boolean;
  isWEB: boolean;
};
const iv = '1234123412ABCDEF';
const key = '1234123412ABCDEF';
const fkey = CryptoJS.enc.Utf8.parse(key);// 密钥
const fiv = CryptoJS.enc.Utf8.parse(iv);// 偏移量
/** 解密方法*/
function decrypt(word) {
  const base64 = CryptoJS.enc.Base64.parse(word)
  const srcs = CryptoJS.enc.Base64.stringify(base64)
  let decrypt = CryptoJS.AES.decrypt(srcs, fkey, {
    iv: fiv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7 // PKCS5Padding的补码方式，其实就是PKCS7
  });
  let decryptedStr = decrypt.toString(CryptoJS.enc.Utf8);
  return decryptedStr.toString();
}

/** 加密方法*/
function encrypt(word) {
  let srcs = CryptoJS.enc.Utf8.parse(word);
  let encrypted = CryptoJS.AES.encrypt(srcs, fkey, {
    iv: fiv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
}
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
 * 1. Object => 'key1=value1&key2=value2'
 * 2. data为Array: ['11', '22', '33']，结合name => 'name=11&name=22&name=33'
 */
const stringify = (data, name?) => {
  let string = "";
  if (data) {
    if (typeof data === "object") {
      if (Array.isArray(data)) {
        for (let key in data) {
          string += `${name}=${data[key]}&`;
        }
      } else {
        for (let key in data) {
          string += `${key}=${data[key]}&`;
        }
      }
      string = string.replace(/&$/gi, '')
    }
  }
  return string;
};

/**
 * @description: 开发环境获取小程序baseUrl
 */
const getRequestBaseUrl = (url: string) => {
  let baseUrl = getBaseUrl();
  // if (["development", "production"].includes(process.env.NODE_ENV)) {
  //   if (process.env.TARO_ENV === "weapp") {
  //     if (new RegExp("^/mdm/").test(url)) {
  //       baseUrl = "http://139.9.159.191:8086";
  //     }
  //     if (new RegExp("^/cps-mobile/").test(url)) {
  //       baseUrl = "http://139.9.159.191:8085";
  //     }
  //     if (new RegExp("^/upload/").test(url)) {
  //       baseUrl = "http://139.9.159.191:8084";
  //     }
  //     if (new RegExp("^/cps-mall/").test(url)) {
  //       baseUrl = "http://139.9.159.191:8091";
  //     }
  //   }
  // }

  return baseUrl;
};

/**
 * @description: 获取url参数，有name返回当前值，没有则返回整个数据对象
 */
const getUrlPrames = (prames?) => {
  const { url, name } = prames || {}
  const newurl = url ? url : window?.location?.href || "";
  const obj = (newurl.match(/([^?=&]+)(=([^&]*))/g) || []).reduce(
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
  // return lodash.get(obj, field);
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
  if (str === '') return ''
  let n = str.length;
  return str.substring(0, n - 9);
}


/**
 * ios系统
 */
function isIOS() {
  let isIphone = navigator.userAgent.includes('iPhone')
  let isIpad = navigator.userAgent.includes('iPad')
  return isIphone || isIpad
}


/**
 * 签名
 */
async function getSignature() {
  let url = window.location.href;
  const jssdkObj = await request.get(
    `/cps-mobile/v1/wx/wxOpen/findWXJsConfig?appType=h5&url=${url}`
  );
  // const jssdkObj = await request.get(scan.SCAN_JSSDK, {appType: process.env.TARO_ENV});
  const { appId, timestamp, nonceStr, signature } =
    jssdkObj && jssdkObj !== true ? jssdkObj : ({} as any);
  if (process.env.TARO_ENV === "h5") {
    wx &&
      wx.config({
        debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
        appId, // 必填，公众号的唯一标识
        timestamp, // 必填，生成签名的时间戳
        nonceStr, // 必填，生成签名的随机串
        signature, // 必填，签名
        jsApiList: [
          "scanQRCode",
          "onMenuShareTimeline",
          "onMenuShareAppMessage",
          "onMenuShareQQ",
          "onMenuShareWeibo",
          "onMenuShareQZone",
          "hideMenuItems",
          "showMenuItems",
          "hideAllNonBaseMenuItem",
          "showAllNonBaseMenuItem",
          "translateVoice",
          "startRecord",
          "stopRecord",
          "onVoiceRecordEnd",
          "playVoice",
          "onVoicePlayEnd",
          "pauseVoice",
          "stopVoice",
          "uploadVoice",
          "downloadVoice",
          "chooseImage",
          "previewImage",
          "uploadImage",
          "downloadImage",
          "getNetworkType",
          "openLocation",
          "getLocation",
          "hideOptionMenu",
          "showOptionMenu",
          "closeWindow",
          "chooseWXPay",
          "openProductSpecificView",
          "addCard",
          "chooseCard",
          "openCard",
        ], // 必填，需要使用的JS接口列表
      });
  }
}

/**
 * 获取openId
 */
async function getOpenId({ path }) {
  if (process.env.TARO_ENV === "weapp") {
    // 小程序
    Taro.redirectTo({
      url: "/views/wallet/index",
    });
  } else {
    // h5
    const origin = window.location.origin;
    window.location.href = `${origin}/cps-mobile/v1/wx/wxSso/authorize?redirectUri=${origin}/cps-mobile/v1/mdm/participator/findOpenId?redirectUri=${origin}${path}`
    return true;
  }
}
/**
 * 校验终端信息是否存在cps
 */
 async function checkDealer(terminals?) {
  // const terminalVoList = (!isEmpty(terminals) ? terminals : Taro.getStorageSync("userInfo")?.terminalVoList) || [];
  let _terminalCodes = "customerCode="+Taro.getStorageSync("userInfo").customerCode;
  // if (!isEmpty(terminalVoList)) {
  //   terminalVoList.forEach((element, i) => {
  //     _terminalCodes += `customerCodes=${element.customerCode}${terminalVoList.length === i + 1 ? "" : "&"
  //       }`;
  //   });
  // } else {
  //   _terminalCodes = "customerCodes=";
  // }
  const regRes = await request.get(`${login.REG_DEALER}?${_terminalCodes}`);
  return regRes === true || isEmpty(regRes) ? false : regRes; // false表示不存在cps
}
export {
  getEnvs,
  getCompany,
  getFieldValue,
  setPrecision,
  stringify,
  getRequestBaseUrl as getBaseUrl,
  getUrlPrames,
  findValueByObj,
  isEmpty,
  ymdTime,
  isIOS,
  getSignature,
  getOpenId,
  decrypt,
  encrypt,
  checkDealer
};
