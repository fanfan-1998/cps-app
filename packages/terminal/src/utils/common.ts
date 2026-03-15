/*
 * @Author: 李洋
 * @Date: 2021-08-06 14:29:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-07 14:25:22
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "./request";
import { login, scan } from "../api";
import CryptoJS from "crypto-js";
import QQMapWX from "./qqmap-wx-jssdk.min.js";
import { getBaseUrl } from 'util'
import store from "../store/index";
import { appGetPrivacySetting } from "./app-native";


let qqmapsdk:any = null;

const { getEnv, ENV_TYPE } = Taro;

type ENVS = {
  isWEAPP: boolean;
  isALIPAY: boolean;
  isWEB: boolean;
};
/**
 * @description: 加密方式
 * AES128
 * AES256
 * 区别: 是密钥长度不同（分别是128bits,256bits)、加密处理轮数不同（分别是10轮，14轮），后者强度高于前者。当前AES是较为安全的公认的对称加密算法。
 */
const iv = "1234123412ABCDEF";
const key = "1234123412ABCDEF";
// const key = CryptoJS.enc.Utf8.parse("1234123412ABCDEF"); //十六位十六进制数作为密钥
// const iv = CryptoJS.enc.Utf8.parse("1234123412ABCDEF"); //十六位十六进制数作为密钥偏移量
const fkey = CryptoJS.enc.Utf8.parse(key); // 密钥
const fiv = CryptoJS.enc.Utf8.parse(iv); // 偏移量
/** 解密方法*/
function decrypt(word) {
  const base64 = CryptoJS.enc.Base64.parse(word);
  const srcs = CryptoJS.enc.Base64.stringify(base64);
  let decrypt = CryptoJS.AES.decrypt(srcs, fkey, {
    iv: fiv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7, // PKCS5Padding的补码方式，其实就是PKCS7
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
    padding: CryptoJS.pad.Pkcs7,
  });
  return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
}
const getEnvs = (): ENVS => {
  const env = getEnv();
  return {
    isWEAPP: env === ENV_TYPE.WEAPP,
    isALIPAY: env === ENV_TYPE.ALIPAY,
    isWEB: env === ENV_TYPE.WEB,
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
const getFieldValue = (value) => {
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
const stringify = (data, name = "key") => {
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
  return string.replace(/&$/gi, "");
};

/**
 * @description: 开发环境获取小程序baseUrl
 */
const getRequestBaseUrl = () => {
  let baseUrl = getBaseUrl();
  // let baseUrl = 'http://172.16.1.77:31383' //杨申本地IP
  // if (["development", "production"].includes(process.env.NODE_ENV)) {
  //   if (process.env.TARO_ENV === "weapp") {
  //     if (new RegExp("^/mdm/").test(url)) {
  //       baseUrl = "http://139.9.159.191:8086";
  //     }
  //     if (new RegExp("^/crm-cps-mobile/").test(url)) {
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
 * 获取图片基本路径
 */
const getImageBaseUrl = () => {
  let baseUrl = getBaseUrl();
  return baseUrl + '/crm-venus/v1/venus/images/'
}

/**
 * @description: 获取url参数，有name返回当前值，没有则返回整个数据对象
 */
const getUrlPrames = (prames?) => {
  const { url, name } = prames || {};
  const newurl = url ? url : window?.location?.href || "";
  const obj = (newurl.match(/([^?=&]+)(=([^&]*))/g) || []).reduce(
    (a, v) => (
      (a[v.slice(0, v.indexOf("="))] = v.slice(v.indexOf("=") + 1)), a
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
function findValueByObj(obj: any, field: string) {}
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
 * ios系统
 */
function isIOS() {
  let isIphone = navigator.userAgent.includes("iPhone");
  let isIpad = navigator.userAgent.includes("iPad");
  return isIphone || isIpad;
}

/**
 * 签名
 */
async function getSignature() {
  console.log(window.location);
  let path = window.location.href;
  const jssdkObj = await request.get(
    `/crm-cps-mobile/v1/wx/wxOpen/findWXJsConfig?appType=h5&url=${path}`
  );
  // const jssdkObj = await request.get(scan.SCAN_JSSDK, {appType: process.env.TARO_ENV});
  const { appId, timestamp, nonceStr, signature } =
    jssdkObj && jssdkObj !== true ? jssdkObj : ({} as any);
  if (process.env.TARO_ENV === "h5") {
    console.log("进入了H5，这是appID", appId);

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
  return jssdkObj;
}
/**
 * 校验终端信息是否存在cps
 */
async function checkTerminal(terminals?) {
  // console.log(Taro.getStorageSync("userInfo").data.data.participatorCode);
  // const terminalVoList = (!isEmpty(terminals) ? terminals : Taro.getStorageSync("userInfo")?.terminalVoList) || [];
  // let _terminalCodes = "";
  // console.log('terminalVoList :>> ', terminalVoList);
  // if (!isEmpty(terminalVoList)) {
  //   terminalVoList.forEach((element, i) => {
  //     _terminalCodes += `terminalCodes=${element.terminalCode}${terminalVoList.length === i + 1 ? "" : "&"
  //       }`;
  //   });
  // } else {
  //   _terminalCodes = "terminalCodes=";
  // }
  // const regRes = await request.get(`${login.REG_TERMINAL}?${_terminalCodes}`);
  // return regRes === true || isEmpty(regRes) ? false : regRes; // false表示不存在cps
}

/**
 * 获取openId
 */
async function getOpenId({ path = "/terminal/index" }) {
  if (process.env.TARO_ENV === "weapp") {
    // 小程序
    Taro.navigateTo({
      url: "/views/wallet/index",
    });
  } else {
    // h5
    const origin = window.location.origin;
    window.location.href = `${origin}/crm-cps-mobile/v1/wx/wxSso/authorize?redirectUri=${origin}/crm-cps-mobile/v1/mdm/participator/findOpenId?redirectUri=${origin}${path}`;
    return true;
  }
}

/**
 * 获取授权信息
 */
const getWxSetting = () => {
  return new Promise((resolve, reject) => {
    Taro.getSetting({
      success(res) {
        if (!res.authSetting['scope.userFuzzyLocation']) {
          console.log("authSetting", res)
          Taro.authorize({
            scope: 'scope.userFuzzyLocation',
            success() {
              // 用户已经同意过地理位置授权，可以直接调用wx.getLocation
              resolve('restart')
            },
            fail() {
              Taro.showModal({
                title: "扫码授权地理位置",
                content: "是否前往授权地址位置？",
                 success: async (res) => {
                  if (res.confirm) {
                    Taro.openSetting()
                  } else if (res.cancel) {
                    await getScanLocation()
                  }
                }
              })
              // 用户未授权，可以引导用户去设置中授权
            }
          })
        } else { // 已经开启
          resolve('open')
        }
      }
    })
  })
}


/**
 * 扫码获取位置信息
 */
 function getScanLocation() {
  return new Promise((resolve, reject) => {
    const location = store.state.app.location || {}
    if (Object.keys(location).length) {
      resolve(location);
      return
    }

    Taro.showLoading({
      title: "获取位置信息中...",
      mask: true,
    });
    Taro.getFuzzyLocation({
      // isHighAccuracy: true, // 开启高精度定位
      // altitude: true, // 传入 true 会返回高度信息，由于获取高度需要较高精确度，会减慢接口返回速度
      type: "gcj02", // wgs84 返回 gps 坐标，gcj02 返回可用于 openLocation 的坐标
      // highAccuracyExpireTime: 3000, // 高精度定位超时时间(ms)，指定时间内返回最高精度，该值3000ms以上高精度定位才有效果
      success: function (res) {
        const latitude = res.latitude;
        const longitude = res.longitude;
        qqmapsdk = new QQMapWX({
          key: process.env.LOCATION_APIKEY, // 必填
        });
        // 经纬度转换成地理位置
        qqmapsdk &&
          qqmapsdk.reverseGeocoder({
            location: {
              latitude, // 纬度
              longitude, // 经度
            },
            success: (reverseGeocoder) => {
              const { status, result } = reverseGeocoder;
              if (status === 0) {
                const selfLocation = {
                  longitude,
                  latitude,
                  address: result.address,
                  provinceName: result.address_component.province,
                  cityName: result.address_component.city,
                  districtName: result.address_component.district,
                  provinceCode: result.ad_info.phone_area_code,
                  cityCode: result.ad_info.city_code,
                  districtCode: result.ad_info.adcode,
                };
                Taro.hideLoading();
                store.commit('setLocation', selfLocation)
                resolve(selfLocation);
              } else {
                Taro.hideLoading();
                reject("error");
              }
            },
          });
      },
      fail:async (e) => {
        console.log(e, '获取地理位置失败');
        const setting = await getWxSetting()
        if (setting === 'open') {
          Taro.showToast({
            title: "请确认手机网络和定位系统已开启！",
            icon: "none",
          })
        }
        if (setting === 'restart') {
          await getScanLocation()
        }
      },
      complete: () => {
        Taro.hideLoading()
      }
    });
  });
}
/**
 * 扫码动作
 */
async function startScan({
  barCode,
  location,
  enterType = "2",
  scanAction = "terminal_in_store",
}, callback) {
  Taro.showLoading({
    title: "获取扫码信息中",
    mask: true,
  });
  const user = Taro.getStorageSync("userInfo");
  const par = {
    barCode,
    // barcode: null, // 本地测试用码
    enterType,
    // scanType: _this.scanType,
    ...location, // 扫码位置
    scanAction,
    barcode: barCode.replace(/^[^,]*(?=,),/g, ""),
    participatorType: "terminal",
    participatorCode: user.participatorCode,
    participatorName: user.participatorName,
  };
  // 清除自动扫码的码信息
  Taro.removeStorageSync("scanCode");
  // request 没有返回更多的有用信息，暂时用Taro.request
  const response = await Taro.request({
    url: getBaseUrl() + scan.SCAN_ADD,
    method: "POST",
    data: par,
    header: {
      jwt: Taro.getStorageSync("userJwt"),
      userType: user.identityType,
    },
  });

  const { success, result, message } = response.data;
  Taro.hideLoading();
  if (success) {
    // 获取recordCode
    let recordValue = result.recordCode;
    if (result.scanCodeException == "none" && result.remark === null) {
      Taro.hideLoading()
      Taro.showToast({
        title: "扫码成功",
        icon: "none",
        duration: 3000,
      });

      // 查询红包情况，是否跳转红包中转页面
      const redpacket = await request.get(scan.SCAN_REBATE, {
        recordCodes: recordValue,
      });
      if (redpacket && redpacket.length) {
        const redpacketReward = redpacket.find(
          (r) => r.rewardType == "redpacket"
        );
        const integral = redpacket.find(
          (r) => r.rewardType == "integral"
        );
        const cost = redpacket.find(
          (r) => r.rewardType == "cost"
        );
        // 如果是红包 跳转到红包页面
        if (
          redpacketReward &&
          redpacketReward.number &&
          redpacketReward.number > 0
        ) {
          Taro.navigateTo({
            url: `/views/scan-new/scanmiddlepage/index?reward=${redpacketReward.number}`,
          });
          return
        }
        // 如果有积分 跳转到继续扫码页面
        if (
          integral &&
          integral.number &&
          integral.number > 0
        ) {
          Taro.navigateTo({
            url: `/views/scan-new/scan-information/index?recordCode=${recordValue}`,
          });
          return
        }
        // 如果有费用 跳转到继续扫码页面
        if (
          cost &&
          cost.number &&
          cost.number > 0
        ) {
          Taro.navigateTo({
            url: `/views/scan-new/scan-information/index?recordCode=${recordValue}`,
          });
          return
        }
        // 什么奖励都没有的时候 看看有没有什么回调函数可以执行下一步
        if (callback) {
          const t = setTimeout(() => {
            callback()
            clearTimeout(t)
          }, 2000)
        }
      }
    } else {
      Taro.hideLoading()
      Taro.showToast({
        title: result.remark,
        icon: "none",
        duration: 3000,
      });
      // 什么奖励都没有的时候 看看有没有什么回调函数可以执行下一步
      if (callback) {
        const t = setTimeout(() => {
          callback()
          clearTimeout(t)
        }, 2000)
      }
    }
  } else {
    Taro.hideLoading()
    Taro.showToast({
      title: message,
      icon: "none",
      duration: 3000,
    });
    // 什么奖励都没有的时候 看看有没有什么回调函数可以执行下一步
    if (callback) {
      const t = setTimeout(() => {
        callback()
        clearTimeout(t)
      }, 2000)
    }
  }
}

/**
 * 连续扫码动作
 */
 async function multipleScan({
  barCode,
  location,
  enterType = "2",
  scanAction = "terminal_in_store",
}, callback, errCallBack) {
  Taro.showLoading({
    title: "扫码入库中...",
    mask: true,
  });
  const user = Taro.getStorageSync("userInfo");
  const par = {
    barCode,
    enterType,
    // scanType: _this.scanType,
    ...location, // 扫码位置
    scanAction,
    barcode: barCode.replace(/^[^,]*(?=,),/g, ""),
    participatorType: "terminal",
    participatorCode: user.participatorCode,
    participatorName: user.participatorName,
  };
  try {
    // request 没有返回更多的有用信息，暂时用Taro.request
    const response = await Taro.request({
      url: getBaseUrl() + scan.SCAN_ADD,
      method: "POST",
      data: par,
      header: {
        jwt: Taro.getStorageSync("userJwt"),
        userType: user.identityType,
      },
    });

    const { success, result, message } = response.data;
    Taro.hideLoading();
    if (success) {
      // 获取recordCode
      let recordValue = result.recordCode;
      if (result.scanCodeException == "none" && result.remark === null) {
        Taro.hideLoading()

        callback(result)
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: result.remark,
          icon: "none",
          duration: 3000,
        });
        errCallBack(result)
      }
    } else {
      Taro.hideLoading()
      Taro.showToast({
        title: message,
        icon: "none",
        duration: 3000,
      });
      errCallBack()
    }
  } catch (e) {
    errCallBack()
  }
}

/**
 * 获取微信code
 */

function getWxCode() {
  return new Promise((resolve,reject) => {
    if(process.env.TARO_ENV === "weapp"){//小程序环境
      wx.login({
        success(res) {
          const {code} = res;
          resolve(code)
        }
      })
    }else {
      reject('当前环境不支持获取code')
    }
  })
}

const getPrivacySetting = () => {
  return appGetPrivacySetting();
}

// 得到本月、上月、下月的起始、结束日期
// getMonth(type,months)  //type为字符串类型，有两种选择，"s"代表开始,"e"代表结束，months为数字类型，不传或0代表本月，-1代表上月，1代表下月
// getMonth("s",1)  //得到本月第一天的yyyy-mm-dd格式日期
// getMonth("e",1)  //得到本月最后一天的yyyy-mm-dd格式日期
function getMonth(type, months) {
	let d = new Date();
	let year = d.getFullYear();
	// let month = d.getMonth() + 1;
	let month = d.getMonth()+1;
	if (Math.abs(months) > 12) {
		months = months % 12;
	};
	if (months != 0) {
		if (month + months > 12) {
			year++;
			month = (month + months) % 12;
		} else if (month + months < 1) {
			year--;
			month = 12 + month + months;
		} else {
			month = month + months;
		};
	};
	month = month < 10 ? "0" + month : String(month);
	let date = d.getDate();
	let firstday = year + "-" + month + "-" + "01";
	let lastday = "";
	if (month == "01" || month == "03" || month == "05" || month == "07" || month == "08" || month == "10" || month ==
		"12") {
		lastday = year + "-" + month + "-" + 31;
	} else if (month == "02") {
		if ((year % 4 == 0 && year % 100 != 0) || (year % 100 == 0 && year % 400 == 0)) {
			lastday = year + "-" + month + "-" + 29;
		} else {
			lastday = year + "-" + month + "-" + 28;
		};
	} else {
		lastday = year + "-" + month + "-" + 30;
	};
	let day = "";
	if (type == "s") {
		day = firstday + ' 00:00:00';
	} else {
		day = lastday + ' 23:59:59';
	};
	return day;
};

// 获取 季 的日期范围
const getSeason = (type) => {
	let d = new Date();
	let year = d.getFullYear();
	// let month = d.getMonth() + 1;
	let month = d.getMonth()+1;
  let str = ''
  if (month > 0 && month <= 3) {
    str = type === 's' ? `${year}-01-01 00:00:00` :
    `${year}-03-31 23:59:59`
  }
  if (month >= 4 && month <= 6) {
    str = type === 's' ? `${year}-04-01 00:00:00` :
    `${year}-06-30 23:59:59`
  }
  if (month >= 7 && month <= 9) {
    str = type === 's' ? `${year}-07-01 00:00:00` :
    `${year}-09-30 23:59:59`
  }
  if (month >= 10 && month <= 12) {
    str = type === 's' ? `${year}-10-01 00:00:00` :
    `${year}-12-31 23:59:59`
  }
  return str
}
// 获取 半年时间范围
const getHalfYear = (type) => {
	let d = new Date();
	let year = d.getFullYear();
	// let month = d.getMonth() + 1;
	let month = d.getMonth()+1;
  let str = ''
  if (month > 0 && month <= 6) {
    str = type === 's' ? `${year}-01-01 00:00:00` :
    `${year}-03-31 23:59:59`
  } else {
    str = type === 's' ? `${year}-07-01 00:00:00` :
    `${year}-12-31 23:59:59`
  }
  return str
}
// 获取 半年时间范围
const getYear = (type) => {
	let d = new Date();
	let year = d.getFullYear();
  let str = ''
  str = type === 's' ? `${year}-01-01 00:00:00` :
  `${year}-12-31 23:59:59`
  return str
}

// 校验扫码二次验证
const scanSecondVerify = () => {
  const user = Taro.getStorageSync('userInfo')
  const data = {
    participatorType: user.identityType,
    participatorCode: user.participatorCode,
  }
  return new Promise((resolve, reject) => {
    request.get(scan.SECOND_VERITY, data).then(response => {
      resolve(response)
    }).catch(err => {
      reject(err)
    })
  })
}

// 选择地址并逆解析省市区信息
const selectAddress = () => {
  return new Promise((resolve, reject) => {
    Taro.chooseLocation({
      success: (res) => {
        const { latitude, longitude, name, address } = res;
        Taro.showLoading({
          title: "加载中...",
          mask: true,
        });
        qqmapsdk = new QQMapWX({
          key: process.env.LOCATION_APIKEY, // 必填
        });
        // 经纬度转换成地理位置
        qqmapsdk.reverseGeocoder({
          location: {
            latitude, // 纬度
            longitude, // 经度
          },
          success: async (reverseGeocoder) => {
            const { status, result } = reverseGeocoder;
            if (status === 0) {
              console.log(result);
              const { province, city, district } = result.address_component

              const info = await request.get(`https://apis.map.qq.com/ws/district/v1/search?&keyword=${province}&key=${process.env.LOCATION_APIKEY}`)
              const info1 = await request.get(`https://apis.map.qq.com/ws/district/v1/search?&keyword=${city}&key=${process.env.LOCATION_APIKEY}`)
              const info2 = await request.get(`https://apis.map.qq.com/ws/district/v1/search?&keyword=${district}&key=${process.env.LOCATION_APIKEY}`)
              console.log(info, info1, info2);
              const location = {
                provinceName: province,
                provinceCode: info[0][0].id,
                cityName: city,
                cityCode: info1[0][0].id,
                districtName: district,
                districtCode: info2[0][0].id,
                longitude,
                latitude,
                address
              };
              Taro.hideLoading();
              resolve(location);
            } else {
              Taro.hideLoading();
              reject(false);
            }
          },
        });
      },
    });
  })
}


/**
 * 数字输入框校验
 * @param value 输入的值
 */
const inputNumberValidation = (value: string | number) => {
  if(value) {
    if(isNaN(Number(value)) || Number(value) < 0) {
      return Number(value.replace(/[^0-9]/g, ""));
    } else {
      return Number(value);
    }
  } else if(Number(value) === 0) {
    return 0
  }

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
  checkTerminal,
  getOpenId,
  decrypt,
  encrypt,
  getScanLocation,
  startScan,
  getWxCode,
  getPrivacySetting,
  getMonth,
  getSeason,
  getHalfYear,
  getYear,
  scanSecondVerify,
  selectAddress,
  multipleScan,
  getImageBaseUrl,
  inputNumberValidation
};
