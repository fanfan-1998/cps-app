<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 11:00:50
 * @Description: 商品扫码结果
-->
<template>
  <bm-layout :onBack="onBack" title="开箱扫码" :header="true">
    <view class="scan-view" @tap="goScancode"> 点击扫码 </view>
    <!-- <view class="scan-view-info">
      点击进行箱码或盒码的扫码
    </view> -->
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
      <view class="bm-button bm-button-linear" @tap="endScan">结束本次扫码</view>
    </view>

    <redpacketDialog
      @end="showDialog = false"
      @next="handleNext"
      :visible="showDialog"
      :amount="rewardAmount"
    />
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { scan, agreement } from "@/api";
import {
  getBaseUrl,
  setPrecision,
  getSignature,
  isEmpty,
  getScanLocation,
} from "@/utils/common";
import { mapState } from "vuex";
import "./index.scss";

import redpacketDialog from "../components/redpacketdialog/index.vue";

export default {
  name: "GoodsScan",
  components: { redpacketDialog },
  data() {
    return {
      enterType: "2", // 录入类型：1-手动，2-扫码
      // scanType: "1", // 扫码类型：1-商品商品入库，2-开单，3-抽奖，4-出库
      visible: false,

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
          value: "0",
        },
      ],
      caseData: "",
      selfLocation: {
        latitude: 0,
        longitude: 0,
      },

      scanAction: "terminal_in_store",
      codeList: [],

      showDialog: false,
      rewardAmount: "0",
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  onLoad(option) {
    const { recordCode, scanAction } = option;
    if (recordCode) {
      this.handleStoreCode(recordCode);
    }
    this.scanAction = scanAction ? scanAction : "terminal_in_store";
  },
  mounted() {
    this.handleGetLocation();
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
    },
    // 扫码
    async scan(prames = {}) {
      Taro.showLoading({
        title: "获取扫码信息中",
        mask: true,
      });
      const user = Taro.getStorageSync("userInfo");
      const _this = this;
      const par = {
        ...prames,
        barcode: null, // 本地测试用码
        enterType: _this.enterType,
        // scanType: _this.scanType,
        ...this.selfLocation, // 扫码位置
        scanAction: this.scanAction,
        barcode: prames.barCode.replace(/^[^,]*(?=,),/g, ""),
        participatorType: "terminal",
        participatorCode: user.participatorCode,
        participatorName: user.participatorName,
      };
      _this.visible = false;

      const res = await Taro.request({
        url: getBaseUrl(scan.SCAN_ADD) + scan.SCAN_ADD,
        method: "POST",
        data: par,
        header: {
          jwt: Taro.getStorageSync("userJwt"),
          userType: user.identityType,
        },
      });
      Taro.hideLoading();

      const { success, result } = res.data;

      if (success) {
        // const scanResults = [..._this.app.scanResults];
        // if (!scanResults.some((v) => v.recordCode == res.recordCode)) {
        //   _this.$store.commit("setScanResults", [res]);
        // }
        const { recordCode, scanCodeException, remark } = result;
        // 获取recordCode
        let recordValue = recordCode;
        if (scanCodeException == "none" && remark == null) {
          Taro.hideLoading();
          Taro.showToast({
            title: "扫码成功",
            icon: "none",
            duration: 3000,
          });
          this.handleStoreCode(recordValue);

          // 查询红包情况，是否跳转红包中转页面
          request
            .get(scan.SCAN_REBATE, {
              recordCodes: recordValue,
            })
            .then((redpacket) => {
              if (redpacket && redpacket.length) {
                const redpacketReward = redpacket.find(
                  (r) => r.rewardType == "redpacket"
                );
                if (
                  redpacketReward &&
                  redpacketReward.number &&
                  redpacketReward.number > 0
                ) {
                  this.rewardAmount = setPrecision(redpacketReward.number);
                  this.showDialog = true;

                }
              }
            });
        } else {
          Taro.hideLoading();
          Taro.showToast({
            title: res.data.result.remark,
            icon: "none",
            duration: 3000,
          });
        }
      } else {
        Taro.hideLoading();
        Taro.showToast({
          title: res.data.message,
          icon: "none",
          duration: 3000,
        });
      }
    },

    // 获取位置信息
    async handleGetLocation() {
      const loc = await getScanLocation();
      this.selfLocation = {
        ...loc,
      };
    },
    // 返利信息
    async getRebateInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_REBATE, {
        recordCodes: this.codeList.join(","),
      });

      if (res) {
        _this.scanRebate.forEach((item2) => {
          const reward = res.find((r) => r.rewardType === item2.rewardType);
          if (reward) {
            item2.value = setPrecision(reward.number || 0);
          }
        });
      }
    },
    // 箱盒信息
    async getCaseInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_CASE, {
        recordCodes: this.codeList.join(","),
      });

      if (res) {
        let temp = this.unitRegular(res);
        let tempCase = "";
        temp.forEach((item) => {
          tempCase += item;
        });
        this.caseData = tempCase;
      }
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
      Taro.navigateTo({
        url: "/views/scan-new/scantips/index",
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
      console.log(this.codeList);
      Taro.setStorageSync("scanCodeList", codeArr);
      this.getRebateInfo(code);
      this.getCaseInfo(code);
    },
    onBack() {
      if (this.isWeapp) {
        Taro.redirectTo({
          url: "/pages/index/index",
        });
      } else {
        window.location.replace(`${window.location.origin}/terminal/index`);
      }
    },
    handleNext() {
      this.showDialog = false;
      this.goScancode();
    },
  },
};
</script>
