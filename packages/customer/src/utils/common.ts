/*
 * @Author: 李洋
 * @Date: 2021-08-06 14:29:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 14:44:47
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import QQMapWX from "./qqmap-wx-jssdk.min.js";
import getBaseUrl from "../../../util/config";
import { scan } from "../api";
import store from "../store/index";

const { getEnv, ENV_TYPE } = Taro;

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
    isWEB: env === ENV_TYPE.WEB,
  };
};

/**
 * 签名
 */
async function getSignature() {
  console.log(window.location.href);
  const jssdkObj = await request.get(
    `/cps-mobile/v1/wx/wxOpen/findWXJsConfig?appType=h5&url=${window.location.href}`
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
  return true;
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
 * 判断数据是否为空
 */
function isEmpty(value) {
  if (value && Object.keys(value).length) return false;
  return true;
}

/**
 * 获取openId
 */
async function getOpenId({ path }) {
  if (process.env.TARO_ENV === "weapp") {
    // 小程序
    Taro.redirectTo({
      url: "/views/turntable/index",
    });
  } else {
    // h5
    const origin = window.location.origin;
    const api = "/cps-mobile/v1/wx/wxSso/findWxUserInfo";
    window.location.href = `${origin}/cps-mobile/v1/wx/wxSso/authorize?scope=snsapi_userinfo&redirectUri=${origin}${api}?redirectUri=${origin}${path}`;
    return true;
  }
}

/**
 * @description: 开发环境获取小程序baseUrl
 */
const getRequestBaseUrl = (url: string) => {
  let baseUrl = getBaseUrl();
  // let baseUrl = 'http://172.16.1.77:31383' //杨申本地IP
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
 * ios系统
 */
function isIOS() {
  let isIphone = navigator.userAgent.includes("iPhone");
  let isIpad = navigator.userAgent.includes("iPad");
  return isIphone || isIpad;
}

function addEventListenerFun() {
  if (window) {
    window.addEventListener(
      "popstate",
      function (res) {
        const { state } = res;
        if (!state.idx) {
          // 是否退出程序
          console.log("是否退出程序??????");
          wx.closeWindow();
        }
      },
      false
    );
  }
}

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

// 获取定位
let qqmapsdk: any = null;
const getLocation = () => {
  return new Promise((resolve, reject) => {
    const location = store.state.app.location || {};
    if (Object.keys(location).length) {
      resolve(location);
      return;
    }
    Taro.showLoading({
      title: "获取位置信息中...",
      mask: true,
    });

    Taro.getLocation({
      // isHighAccuracy: true, // 开启高精度定位
      // altitude: true, // 传入 true 会返回高度信息，由于获取高度需要较高精确度，会减慢接口返回速度
      type: "gcj02", // wgs84 返回 gps 坐标，gcj02 返回可用于 openLocation 的坐标
      highAccuracyExpireTime: 3000, // 高精度定位超时时间(ms)，指定时间内返回最高精度，该值3000ms以上高精度定位才有效果
      success: function (res) {
        const latitude = res.latitude;
        const longitude = res.longitude;

        qqmapsdk = new QQMapWX({
          key: process.env.LOCATION_APIKEY, // 必填
        });
        // 经纬度转换成地理位置
        qqmapsdk.reverseGeocoder({
          location: {
            latitude, // 纬度
            longitude, // 经度
          },
          success: (reverseGeocoder) => {
            const { status, result } = reverseGeocoder;
            if (status === 0) {
              const provinceCode = result.ad_info.city_code || "";
              const selfLocation = {
                longitude,
                latitude,
                provinceName: result.address_component.province,
                cityName: result.address_component.city,
                districtName: result.address_component.district,
                provinceCode: provinceCode ? provinceCode.slice(0, 4) : "",
                cityCode: result.ad_info.city_code,
                districtCode: result.ad_info.adcode,
              };
              Taro.hideLoading();
              store.commit("setLocation", selfLocation);
              resolve(selfLocation);
            } else {
              Taro.hideLoading();
              reject(false);
            }
          },
        });
      },
    });
  });
};
/**
 * 扫码动作
 */
async function startScan({
  barCode,
  location,
  enterType = "2",
  scanAction = "consumer_scan_code",
}) {
  Taro.showLoading({
    title: "数据加载中...",
    mask: true,
  });
  const user = Taro.getStorageSync("userInfo");
  const par = {
    barCode,
    enterType,
    ...location, // 扫码位置
    scanAction,
    barcode: barCode.replace(/^[^,]*(?=,),/g, ""),
    participatorType: "consumer",
    participatorCode: user.participatorCode,
    participatorName: user.participatorName,
  };
  // 清除自动扫码的码信息
  Taro.removeStorageSync("scanCode");
  // request 没有返回更多的有用信息，暂时用Taro.request
  try {
    const res = await request.post(
      getBaseUrl(scan.SCAN_ADD) + scan.SCAN_ADD,
      par
    );
    if (res) {
      if (res.scanCodeException == "none" && res.remark === null) {
        // 正常扫码结果
        Taro.hideLoading();

        // 新的扫码流程
        // eventRespData 返回的 活动 信息 <Array>
        const { eventRespData, recordCode } = res;
        // 先获取协议活动奖励
        getActivityDetail(recordCode, eventRespData, res.productName);
      } else {
        Taro.hideLoading()
        // 扫码异常
        Taro.showToast({
          title: res.remark,
          icon: "none",
          duration: 3000,
        });
      }
    } else {
      Taro.hideLoading()
      Taro.showToast({
        title: res.message || res.error || "扫码失败",
        icon: "none",
        duration: 3000,
      });
    }
  } catch (e) {
    const { message } = e.data;
    const err =
      message == "last block incomplete in decryption" ? "无效信息" : message;
    Taro.hideLoading()
    Taro.showToast({
      title: err || "码信息错误",
      icon: "none",
      duration: 3000,
    });
  }
}

// 获取扫码活动奖励信息
const getActivityDetail = (recordCode, eventRespData, productName) => {
  // 扫码结果跳转到 红包开奖页面
  request
    .get(scan.FIND_SCAN_ACTIVITY_DETAUL + recordCode)
    .then((response) => {
      // 红包活动
      const redpacketActivitys = eventRespData.filter(e => e.triggerAction === 'scan_code')
      // 抽奖活动
      const rewardActivitys = eventRespData.filter(e => e.triggerAction === 'reward')
      // 把抽奖本品名字给附上
      rewardActivitys.forEach(item => {
        const keys = Object.keys(item.awardMap)
        let obj = {}
        keys.forEach(key => {
          obj[key] = item.awardMap[key].map(e => {
            return {
              ...e,
              awardContentName: e.awardType === "bottle_self" ? productName : e.awardContentName
            }
          })
        })
        item.awardMap = obj
      })
      // 九宫格lotteryType: "squared"
      // const squaredActivity = rewardActivitys.filter(e => e.lotteryType === 'squared')
      // 按钮
      // const buttonActivity = rewardActivitys.filter(e => e.lotteryType === 'button')
      // vuex 存储活动信息
      if (eventRespData && eventRespData.length) {
        store.commit('storeActivityList', redpacketActivitys)
        store.commit('storeRewardActivityList', rewardActivitys)
        // store.commit('storeRewardButtinActivityList', buttonActivity)
        Taro.setStorageSync('storeRewardActivityList', rewardActivitys)
        // Taro.setStorageSync('storeRewardButtinActivityList', buttonActivity)
      }
      const redpacket = response.find((e) => e.rewardType === "redpacket");
      if (redpacket) {
        const { triggerObject, number } = redpacket;
        // 如果协议活动 有奖励 先去协议活动开奖页面
        if (Number(number) > 0) {
          Taro.navigateTo({
            url: `/views/activity/redpacketAgreement/index?recordCode=${recordCode}&number=${number}`,
          });
        } else if (redpacketActivitys && redpacketActivitys.length) {
          // 如果没有协议奖励 但是有红包活动 去红包活动
          Taro.redirectTo({
            url: `/views/activity/redpacket/index?recordCode=${recordCode}`,
          });
        } else if (rewardActivitys && rewardActivitys.length) {
          // 如果有抽奖活动
          Taro.redirectTo({
            url: `/views/activity/luckydraw/index?recordCode=${recordCode}`,
          });
        } else {
          // 奖励为0 同时没有匹配到任何活动
          Taro.navigateTo({
            url: `/views/scan/scantips/index?recordCode=${recordCode}`,
          });
        }
      } else if (redpacketActivitys && redpacketActivitys.length) {
        // 如果没有协议奖励 但是有红包活动 去红包活动
        Taro.redirectTo({
          url: `/views/activity/redpacket/index?recordCode=${recordCode}`,
        });
      } else if (rewardActivitys && rewardActivitys.length) {
        // 如果有抽奖活动
        Taro.redirectTo({
          url: `/views/activity/luckydraw/index?recordCode=${recordCode}`,
        });
      } else {
        Taro.navigateTo({
          url: `/views/scan/scantips/index?recordCode=${recordCode}`,
        });
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

const getPrivacySetting = () => {
  return new Promise((resolve, reject) => {
     // 基础库2.33.0 之后需要自行显示 隐私协议，并让用户触发 同意隐私协议 才能拿到各种授权信息
    // 包括 getLocation 
    wx.getPrivacySetting({
      success: (res) => {
        resolve(res)
        // 返回结果为: res = { needAuthorization: true/false, privacyContractName: '《xxx隐私保护指引》' }
      },
      fail: (e) => {
        reject(e)
      },
    });
  })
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
        const { latitude, longitude, name } = res;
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
          success: (reverseGeocoder) => {
            const { status, result } = reverseGeocoder;
            if (status === 0) {
              const { province, city, district } = result.address_component
              const location = {
                longitude,
                latitude,
                address: province + city + district + name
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

export {
  getEnvs,
  getSignature,
  getUrlPrames,
  isEmpty,
  getOpenId,
  getRequestBaseUrl as getBaseUrl,
  isIOS,
  addEventListenerFun,
  setPrecision,
  getLocation,
  startScan,
  getPrivacySetting,
  scanSecondVerify,
  selectAddress
};
