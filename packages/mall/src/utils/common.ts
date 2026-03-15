/*
 * @Author: 李洋
 * @Date: 2021-08-06 14:29:30
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-18 14:06:28
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import lodash from "lodash";
import CryptoJS from "crypto-js";
const { getEnv, ENV_TYPE } = Taro;

type ENVS = {
  isWEAPP: boolean;
  isALIPAY: boolean;
  isWEB: boolean;
};
const iv = 'UktEwPiokTfVTPuN';
const key = 'LiRPsOHAdiEUXGNAUHSgzfYuxsVAoHRH';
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
    }
  }
  return string.replace(/&$/gi, '');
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

/**
 * 终端，经销商跳积分商城
 */
function isJumpMall(path = '/terminal/index') {
  const params = JSON.parse(decodeURIComponent(getUrlPrames()?.params || '{}'));
  if (params?.path) {
    if (window) {
      const origin = window.location.origin;
      window.addEventListener(
        "popstate",
        function (e) {
          console.log('mall-监听物理返回按钮', e, `${origin}${path}`)
          // window.location.href = `${origin}${path}`;
        },
        false
      );
    }
  }
}

function addEventListenerFun({ type = 'terminal', data }) {
  if (window) {
    window.addEventListener(
      "popstate",
      function (res) {
        const { state } = res;
        if (window?.parent) {
          // window.parent.history.pushState({page: 'mall'}, "积分商城", `?pageType=mall`);
          if (!state.idx) {
            // window.parent.history.back();
            // window.parent.postMessage({ type, data }, "*");
            window.parent.location.replace(`${window.location.origin}/${type}/index`)
          }
        }
      },
      false
    );
  }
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
  ymdTime,
  isJumpMall,
  addEventListenerFun,
  decrypt,
  encrypt
};
