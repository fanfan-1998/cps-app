/*
 * @Author: 李洋
 * @Date: 2021-08-09 14:35:54
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:57:20
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import { setPrecision } from "@/utils/common";
import request from "@/utils/request";
import { home } from "@/api";

const scanResults = Taro.getStorageSync("scanResults") || [];
let switchData = [
  {
    title: "入库",
    className: "",
    label: "0箱0盒",
    field: "totals",
  },
  {
    title: "合规",
    className: "bm-color-blue",
    label: "0箱0盒",
    field: "complianceScanResults",
  },
  {
    title: "违规",
    className: "bm-color-red",
    label: "0箱0盒",
    field: "violationScanResults",
  },
];
export default {
  state: {
    location: {}, // 地址定位信息
    registers: {
      location: "",
      terminalAddress: "",
      latitude: "",
      longitude: "",
      terminalName: "",
      registrationNumber: "",
      poiaddress: "",
      poiPlace: "",
      shopSign: [],
      channel: "",
      businessLicense: [],
      companyName: "",
      legalPersonSName: "",
      idNumber: "",
      contactPersonName: "",
      contactPersonPhone: "",
      code: "",
    }, // 终端注册信息
    scanResults, // 合规扫码结果集合
    complianceScanResults: scanResults.filter(
      (v) => v.scanCodeException == "0"
    ), // 违规扫码结果集合
    violationScanResults: scanResults.filter((v) => v.scanCodeException != "0"), // 违规扫码结果集合
    switchData: [], // （入库 合规 违规）集合
    labelString: "",
    redBalance: "0.00", // 红包余额
    // 积分商城数据
    mallInfos: Taro.getStorageSync("mallInfos") || {},
    agreements: {
      badgeNum: 0,
      resourNum: 0,
    },
    indexSummaryData: {
      integral: 0,
      redpacket: '0.00',
      cost: '0.00',
      coupon: 0,
    },
    // 继续开箱
    continueUnpacking: false,
    scanLoaction: {}
  },
  getters: {},
  mutations: {
    getLabel(state, data) {
      const _data = data || [];
      const boxNum = _data.filter((v) => v.barCodeType == 1).length;
      const bottleNum = _data.filter((v) => v.barCodeType == 2).length;
      state.labelString = `${boxNum}箱${bottleNum}盒`;
    },
    // 地址定位信息
    setLocation(state, loca) {
      state.location = { ...loca };
    },
    // 设置终端注册信息
    setRegisters(state, registers) {
      const poiPlace =
        (registers.poiPlace && registers.poiPlace.replace(/\s+/g, "")) || "";
      const poiaddress = registers.poiaddress || "";
      state.registers = { ...state.registers, ...registers };
      if (poiPlace || poiaddress)
        state.registers.terminalAddress = poiPlace + poiaddress;
    },
    clearRegisters(state) {
      state.registers = {};
    },
    // 保存扫码结果集合
    setScanResults(state, scanResults) {
      const data = [...state.scanResults, ...scanResults];
      const obj: any = {};
      state.scanResults = data.reduce((item: any, next: any) => {
        obj[next.id] ? "" : (obj[next.id] = true && item.push(next));
        return item;
      }, []);
      let datas: any = {
        complianceScanResults: state.scanResults.filter(
          (v) => v.scanCodeException == "0"
        ),
        violationScanResults: state.scanResults.filter(
          (v) => v.scanCodeException != "0"
        ),
      };
      datas.totals = [
        ...datas.complianceScanResults,
        ...datas.violationScanResults,
      ];
      state.switchData = switchData.map((v) => {
        this.commit("getLabel", datas[v.field]);
        v.label = state.labelString;
        return { ...v };
      });
    },
    // 清空扫码结果集合
    clearScanResults(state) {
      state.scanResults = [];
      state.violationScanResults = [];
    },
    // 保存红包余额
    setRedBalance(state, redBalance) {
      state.redBalance = setPrecision(redBalance);
    },
    // 清空红包余额
    clearRedBalance(state) {
      state.redBalance = "0.00";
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
    setAgreements(state, agreements) {
      state.agreements = agreements;
    },
    // 获取首页统计数据
    setIndexSummaryData(state) {
      state.indexSummaryData = {
        integral: 0,
        redpacket: '0.00',
        cost: '0.00',
        coupon: 0,
      }
      const t = new Date().getTime()
      request.get(home.SUMMARY + `?t=${t}`).then((response) => {
        const data = response || [];
        data.forEach((item) => {
          if (["redpacket", "cost"].includes(item.rewardType)) {
            state.indexSummaryData[item.rewardType] = setPrecision(item.number);
          } else {
            state.indexSummaryData[item.rewardType] = item.number;
          }
        });
      });
    },
    // 继续开箱
    continueUnpacking(state, data) {
      state.continueUnpacking = data
      console.log(data, 'continueUnpacking')
    },
    // 保存位置信息
    setScanLocation(state, data) {
      state.scanLoaction = {
        ...data
      }
    }
  },
  actions: {},
};
