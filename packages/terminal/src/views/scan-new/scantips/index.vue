<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 11:01:04
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="开箱完成" :header="true">
    <view class="scantips">
      <view class="bm-tips">
        <view class="bm-tips-header">
          <image
            class="image"
            :src="imagesBaseUrl + '/scan-success@2x.png'"
          />
          <view class="text1">红包已自动提现，请到微信钱包查看！</view>
          <!-- <view class="switch-box">
            <view
              :class="`switch-item switch-item-${item.className}`"
              v-for="(item, index) in app.switchData"
              :key="index"
            >
              <view class="label">{{ item.label }}</view>
              <view class="title">{{ item.title }}</view>
            </view>
          </view> -->
        </view>
        <view class="bm-tips-content" v-if="scanRebate.length">
          <view class="bm-divider"
            ><at-divider content="获得奖励" lineColor="#DEDEDE"
          /></view>
          <view class="content">
            <view
              :class="`content-item ${tipsClass(rewardData.length, index)}`"
              v-for="(items, index) in scanRebate"
              :key="items.flag"
            >
              <image :class="items.className" />
              <view class="text1">{{ items.value }}</view>
              <view class="text2">{{ items.name }}</view>
            </view>
          </view>
        </view>
        <view class="bm-tips-footer">
          <view class="left" @tap="() => goPage(1)">返回首页</view>
          <!-- <view class="right" @tap="() => goPage(2)">查看扫码结果</view> -->
        </view>
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { scan } from "@/api";
import {
  setPrecision,
  getSignature,
  isEmpty,
} from "@/utils/common";
import { mapState } from "vuex";
import "./index.scss";

const contents = [
  {
    rewardType: "redpacket",
    flag: "1",
    icon: require("../../../assets/images/red-reward@2x.png"),
    value: '0.00',
    label: "红包奖励"
  },
  {
    rewardType: "integral",
    flag: "2",
    // icon: require("../../../assets/images/integral-reward@2x.png"),
    value: '0',
    label: "积分奖励"
  },
  {
    rewardType: "cost",
    flag: "3",
    // icon: require("../../../assets/images/cost-reward@2x.png"),
    value: '0.00',
    label: "费用奖励"
  }
]
export default {
  name: "GoodsScan",
  data() {
    return {
      // 扫码信息展示
      scanExhibitions: {
        boxNum: 0, // 箱数
        bottleNum: 0, // 瓶数
        standardBox: { standardUnit: "" }, // 标箱信息
      },
      rewardData: [],
      scanRebate: [{
        rewardType: "redpacket",
        className: 'red-packet',
        name: '红包',
        value: '0.00'
      }, {
        rewardType: "integral",
        className: 'integral',
        name: '积分',
        value: '0.00'
      }, {
        rewardType: "cost",
        className: 'cost',
        name: '费用',
        value: '0.00'
      }],
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  created() {
    this.getScanExhibitions();
    //       this.getScanSwitch();
  },
  mounted() { },
  methods: {
    // 扫码信息展示请求
    async getScanExhibitions() {
      let rebateInfo = Taro.getStorageSync('rebateInfo')?Taro.getStorageSync('rebateInfo'):[]
      if (rebateInfo.length!=0) {
        this.scanRebate.forEach(item => {
          let rebate = rebateInfo.find(rebate => rebate.rewardType === item.rewardType)
          if (rebate) {
            item.value = rebate.number || rebate.value
          }
        })
      }
    },
    // 标箱转换请求
    async getScanSwitch() {
      let _barCodes = "";
      this.app.scanResults.forEach((element, i) => {
        _barCodes += `barCodes=${element.barCode}${
          this.app.scanResults.length === i + 1 ? "" : "&"
          }`;
      });
      const res = await request.get(`${scan.SCAN_SWITCH}?${_barCodes}`);
      this.scanExhibitions.standardBox = res && res !== true ? res : {};
    },
    tipsClass(length, index) {
      if (length < 2) {
        return 'margin-right-none'
      }
      if (length == 2 && index == 1) {
        return 'margin-right-none'
      }
      if (length > 2 && (index + 1) / 3 == 1) {
        return 'margin-right-none'
      }
      return 'margin-right'
    },
    onBack() {
      if (process.env.TARO_ENV === "weapp") {
        Taro.redirectTo({
          url: "/pages/index/index",
        });
      } else {
        window.location.href = `${window.location.origin}/terminal/index`;
      }
    },
    goPage(type) {
      Taro.setStorageSync('rebateInfo',[])
      Taro.setStorageSync('caseInfo',{})

      if (type === 1) {
        this.onBack();
      }
      if (type === 2) {
        if (process.env.TARO_ENV === 'weapp') {
          Taro.redirectTo({
            url: "/views/scan/scanrecord/index?"
          });
        } else {
          window.location.href = `${window.location.origin}/terminal/scan/scanrecord`;
        }
        return;
      }
    }
  },
};
</script>
