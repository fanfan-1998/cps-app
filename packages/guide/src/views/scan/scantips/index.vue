<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:52:51
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="提示页面" :header="true">
    <view class="scantips">
      <view class="bm-tips">
        <view class="bm-tips-header">
          <image
            class="image"
            :src="imagesBaseUrl + '/scan-success@2x.png'"
          />
          <view class="text1">成功完成本次入库</view>
          <view class="switch-box">
            <view
              :class="`switch-item switch-item-${item.className}`"
              v-for="(item, index) in app.switchData"
              :key="index"
            >
              <view class="label">{{ item.label }}</view>
              <view class="title">{{ item.title }}</view>
            </view>
          </view>
        </view>
        <view class="bm-tips-content" v-if="rewardData.length">
          <view class="bm-divider"
            ><at-divider content="获得奖励" lineColor="#DEDEDE"
          /></view>
          <view class="content">
            <view
              :class="`content-item ${tipsClass(rewardData.length, index)}`"
              v-for="(items, index) in rewardData"
              :key="items.flag"
            >
              <image class="icon" :src="items.icon" />
              <view class="text1">{{ items.value }}</view>
              <view class="text2">{{ items.label }}</view>
            </view>
          </view>
        </view>
        <view class="bm-tips-footer">
          <view class="left" @tap="() => goPage(1)">返回首页</view>
          <view class="right" @tap="() => goPage(2)">查看扫码结果</view>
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
    flag: "1",
    icon: require("../../../assets/images/red-reward@2x.png"),
    value: '0.00',
    label: "红包奖励"
  },
  {
    flag: "2",
    icon: require("../../../assets/images/integral-reward@2x.png"),
    value: '0',
    label: "积分奖励"
  },
  {
    flag: "3",
    icon: require("../../../assets/images/cost-reward@2x.png"),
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
      if (this.app.scanResults.length) {
        this.scanExhibitions.boxNum = this.app.scanResults.filter(
          (v) => v.barCodeType == 1
        ).length;
        this.scanExhibitions.bottleNum = this.app.scanResults.filter(
          (v) => v.barCodeType == 2
        ).length;
        let _recordCodes = "";
        this.app.scanResults.forEach((element, i) => {
          _recordCodes += `recordCodes=${element.recordCode}${
            this.app.scanResults.length === i + 1 ? "" : "&"
            }`;
        });
        const res = await request.get(
          `${scan.SCAN_EXHIBITION}?${_recordCodes}`
        );
        this.rewardData =
          res && res !== true
            ? res
              .filter((v) => v.amount)
              .map((v) => {
                return {
                  label: v.name,
                  value: v.flag == 2 ? v.amount : setPrecision(v.amount),
                  flag: v.flag,
                  icon: contents.find(cont => cont.flag === v.flag)?.icon
                };
              })
            : [];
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
        window.location.href = `${window.location.origin}/guide/index`;
      }
    },
    goPage(type) {
      if (type === 1) {
        this.onBack();
      }
      if (type === 2) {
        if (process.env.TARO_ENV === 'weapp') {
          Taro.redirectTo({
            url: "/views/scan/scanrecord/index?"
          });
        } else {
          window.location.href = `${window.location.origin}/guide/scan/scanrecord`;
        }
        return;
      }
    }
  },
};
</script>
