/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 11:25:50
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { scan } from "@/api";
import { setPrecision } from "@/utils/common";

export default {
  state: {
    location: {}, // 地址定位信息
    address: Taro.getStorageSync("address") || {}, // 地址信息
    mallInfos: Taro.getStorageSync("mallInfos") || {
      integrals: { num: 0 },
    },
    scanInfo: Taro.getStorageSync("scanInfo") || {
      barCode: null,
      scanLocation: {
        latitude: null,
        longitude: null,
      },
    },
    // 触发登录
    startLogin: false,
    // 红包活动信息
    activityList: [],
    // 抽奖活动信息
    rewardActivityList: [],
    // 按钮抽奖活动
    rewardButtonActivityList: [],
    indexSummaryData: {
      integral: 0,
      redpacket: 0.00,
      gift: 0,
      coupon: 0
    }
  },
  getters: {},
  mutations: {
    // 地址定位信息
    setLocation(state, loca) {
      state.location = { ...loca };
      console.log(state.location)
    },
    // 地址保存信息
    setAddAddress(state, addAddress) {
      const poiPlace = state.address.poiPlace
        ? state.address.poiPlace.replace(/\s+/g, "")
        : "";
      const poiaddress = state.address.poiaddress;
      state.address = { ...state.address, ...addAddress };
      if (poiPlace || poiaddress)
        state.address.terminalAddress = poiPlace + poiaddress;
    },
    clearAddress(state) {
      state.address = {};
    },
    /**
     * @description: // 保存积分商城数据
     * @param mallInfos
     * { 
        integrals: {
          num: 0 // 积分
        }
      }
     */
    setMallInfos(state, mallInfos) {
      state.mallInfos = { ...state.mallInfos, ...mallInfos };
    },
    setScanInfo(state, scanInfo) {
      state.scanInfo = {
        ...state.scanInfo,
        ...scanInfo,
        enterType: "2", // 录入类型：1-手动，2-扫码
        scanType: "4", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
        scanLocation: {
          latitude: null,
          longitude: null,
        },
      };
    },
    clearScanInfo(state) {
      state.scanInfo = {
        barCode: null,
        scanLocation: {
          latitude: null,
          longitude: null,
        },
      };
    },
    // 存储红包活动信息
    storeActivityList(state, activity) {
      state.activityList = activity
    },
    // 存储抽奖活动信息
    storeRewardActivityList(state, activity) {
      state.rewardActivityList = activity
    },
    // 存储抽奖活动信息
    storeRewardButtinActivityList(state, activity) {
      state.rewardButtonActivityList = activity
    },
    // 回去用户的 扫码奖励 积分红包卡券信息
    getUserScanInfo(state) {
      request.get(scan.SCAN_CODE_REWARD).then(response => {
        if (response) {
          response.forEach((item) => {
            if (item.rewardType == "redpacket") {
              state.indexSummaryData.redpacket = setPrecision(item.number);
            }
            if (item.rewardType == "integral") {
              state.indexSummaryData.integral = item.number || 0;
            }
            if (item.rewardType == "coupon") {
              state.indexSummaryData.coupon = item.number || 0;
            }
            if (item.rewardType == "gift") {
              state.indexSummaryData.gift = item.number || 0;
            }
          });
        }
      })
    }
  },
  actions: {
    // app onlunach 触发登录
    appLogin({ state }, action) {
      state.startLogin = action;
    },
  },
};
