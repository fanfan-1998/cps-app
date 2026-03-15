<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:50:43
 * @Description: 商品扫码结果
-->
<template>
  <bm-layout>
    <view class="scan-view" @tap="goScancode"> 点击扫码 </view>
    <!-- <view class="scan-view-info"> 点击扫码 </view> -->
    <view class="scan-info">
      <view class="unit-number">
        <view class="red-info">
          {{ caseData }}
        </view>
      </view>
      <view class="scan-rebate">
        <view class="item" v-for="(item, index) in scanRebate" :key="index">
          <view class="item-icon">
            <view :class="item.className"></view>
            <view>{{ item.name }}</view>
          </view>
          <view>{{ item.value }}</view>
        </view>
      </view>
    </view>
    <view class="buttom-box">
      <!-- <view class="buttom left">扫码记录</view> -->
      <view class="buttom right" @tap="endScan">结束本次扫码</view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "../../../utils/request";
import { getBaseUrl } from "@/utils/common";
import { scan, agreement } from "../../../api";
import { setPrecision, getSignature, isEmpty } from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";
import "./index.scss";

import showModal from "../../../utils/showModal";
import { getScanLocation, startScan } from "@/utils/common";

const ruleItem = {
  type: "text",
  field: "value",
  value: "",
  props: {
    placeholder: "请手动输入录入码",
    maxlength: 20,
    clear: true,
  },
};
export default {
  name: "GoodsScan",
  components: {},
  data() {
    return {
      isEndScan: false,
      barCodeType: "1", // 码类型：1-箱码，2-盒码，3-盖内码
      enterType: "2", // 录入类型：1-手动，2-扫码
      // scanType: "1", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
      visible: false, // 手动录入码可见性
      // 手动录入码
      rule: [ruleItem],
      // 获取扫码定位
      scanLocation: {
        latitude: null,
        longitude: null,
      },
      // 扫码异常数据字典
      scanCodeException: [],
      isFirstSubmit: true,
      // 扫码记录数据
      contentData: [],
      scanRebate: [
        {
          rewardType: "redpacket",
          className: "red-packet",
          name: "红包",
          value: "0.00",
        },
        {
          rewardType: "cost",
          className: "cost",
          name: "费用",
          value: "0.00",
        },
        {
          rewardType: "integral",
          className: "integral",
          name: "积分",
          value: "0.00",
        },
      ],
      caseData: "",

      qqmapsdk: "",
      provinceCode: "5101", //省份编码
      cityCode: "", //市编码
      districtCode: "", //区编码
      provinceName: "", //省份名称
      cityName: "", //市名称
      districtName: "", //区名称
      recordCode: "",
      selfLocation: {
        // 添加自己的定位点
        id: 0,
        latitude: 0,
        longitude: 0,
        width: 30,
        height: 30,
      },

      scanAction: "dealer_in_store",
      codeList: [],
      sourceCode: ''
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  onLoad(option) {
    this.handleStoreCode(option.recordCode);
    this.scanAction = option.scanAction ? option.scanAction : "dealer_in_store";
    this.sourceCode = option.sourceCode ? option.sourceCode : "";
  },
  created() {
    const _this = this;
    if (!this.isWeapp) {
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
    }
  },
  async mounted() {
    if (!this.isWeapp) {
    } else {
      this.handleGetLocation();
    }
  },
  onHide(res) {
    if (this.isWeapp) {
      wx.offLocationChange((res) => {
        console.log(res, "取消监听实时地理位置变化事件");
      });
    }
  },
  methods: {
    // 扫码
    goScancode() {
      const _this = this;
      if (this.isWeapp) {
        Taro.scanCode({
          success: (e) => {
            let barCode = e.result;
            if (barCode) {
              _this.scan({ barCode });
            }
          },
        });
      }
      // else {
      //   this.getWxJSSDK("scanQRCode");
      // }
    },
    // 扫码
    async scan(prames = {}) {
      const params = {
        barCode: prames.barCode,
        location: this.selfLocation,
        enterType: this.enterType,
        scanAction: this.scanAction,
      }
      if (this.sourceCode) {
        params.sourceCode = this.sourceCode
        params.sourceType = 'terminal'
      }
      const res = await startScan(params);
      this.visible = false;

      if (res) {
        // 获取recordCode
        let recordValue = res.recordCode;
        Taro.hideLoading()
        Taro.showToast({
          title: "扫码成功",
          icon: "none",
          duration: 3000,
        });
        this.handleStoreCode(recordValue);
      }
    },

    // 获取位置信息
    async handleGetLocation() {
      this.selfLocation = await getScanLocation();
    },

    // 返利信息
    async getRebateInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_REBATE, {
        recordCodes: this.codeList.join(","),
      });
      // let rebateInfo = Taro.getStorageSync("rebateInfo")
      //   ? Taro.getStorageSync("rebateInfo")
      //   : [];
      // 拿到本地存储的值或者新建本地存储
      // if (rebateInfo.length == 0) {
      //   rebateInfo = res;
      // } else {
      //   rebateInfo.forEach((item) => {
      //     res.forEach((item2) => {
      //       if (item.rewardType == item2.rewardType) {
      //         item.number += item2.number;
      //       }
      //     });
      //   });
      // }
      // 使用接口返回数据
      if (res) {
        _this.scanRebate.forEach((item2) => {
          const reward = res.find((r) => r.rewardType === item2.rewardType);
          if (reward) {
            item2.value = setPrecision(reward.number || 0);
          }
        });
      }
      // Taro.setStorageSync("rebateInfo", rebateInfo);
    },
    // 箱盒信息
    async getCaseInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_CASE, {
        recordCodes: this.codeList.join(","),
        // recordCodes: "SR2023060200000557"
      });
      // let caseInfo =
      //   Object.keys(Taro.getStorageSync("caseInfo")).length !== 0
      //     ? Taro.getStorageSync("caseInfo")
      //     : {};

      // // 拿到本地存储的值或者新建本地存储
      // if (Object.keys(caseInfo).length === 0) {
      //   caseInfo = res;
      // } else {
      //   const result = {};
      //   for (const key in caseInfo) {
      //     if (caseInfo.hasOwnProperty(key)) {
      //       result[key] = caseInfo[key] + (res[key] || 0);
      //     }
      //   }
      //   for (const key in res) {
      //     if (res.hasOwnProperty(key) && !result.hasOwnProperty(key)) {
      //       result[key] = res[key];
      //     }
      //   }
      //   caseInfo = result;
      // }
      // 使用接口返回数据
      if (res) {
        let temp = this.unitRegular(res);
        let tempCase = "";
        temp.forEach((item) => {
          tempCase += item;
        });
        this.caseData = tempCase;
      }
      // Taro.setStorageSync("caseInfo", caseInfo);
    },

    // 正则匹配产品数
    unitRegular(res_unit) {
      let _this = this;
      // 定义正则表达式，匹配“码”之前的文字
      let regex = /(.+)(码)/;
      // 遍历 data 中的每一项
      let result = Object.keys(res_unit).map((key) => {
        // 匹配“码”之前的文字
        let value = res_unit[key];
        let unitName = key.match(regex)[1];
        return `${value}${unitName}`;
      });
      return result;
    },

    // 结束扫码
    endScan() {
      Taro.setStorageSync("caseInfo", this.caseInfo);
      Taro.setStorageSync("rebateInfo", this.scanRebate);
      Taro.removeStorageSync("scanCodeList");
      Taro.redirectTo({
        url: "/views/scan/scantips/index",
      });
    },
    // 存储码信息
    handleStoreCode(code) {
      const storageCode = Taro.getStorageSync("scanCodeList");
      let codeArr = [...this.codeList, code];
      if (storageCode && storageCode.length) {
        codeArr = [...codeArr, ...storageCode];
      }
      codeArr = [...new Set(codeArr)];
      this.codeList = codeArr;
      Taro.setStorageSync("scanCodeList", codeArr);
      this.getRebateInfo(code);
      this.getCaseInfo(code);
    },
  },
};
</script>
