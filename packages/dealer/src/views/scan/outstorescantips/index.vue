<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:50:25
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="出库扫码成功" :header="true">
    <view class="scantips">
      <view class="bm-tips">
        <view class="bm-tips-header">
          <image
            class="image"
            :src="imagesBaseUrl + '/scan-success@2x.png'"
          />
          <view class="text1">出库扫码成功</view>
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
        <view class="bm-tips-content" v-if="hasReward && rewardData.length">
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
          <view class="right" @tap="() => goPage(1)">返回首页</view>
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
import { setPrecision, getSignature, isEmpty } from "@/utils/common";
import { mapState } from "vuex";
import "./index.scss";

const contents = [];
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
      rewardData: [
        {
          flag: "1",
          key: "redpacket",
          icon: require("../../../assets/images/red-reward@2x.png"),
          value: "0.00",
          label: "红包奖励",
        },
        {
          flag: "2",
          key: "integral",
          // icon: require("../../../assets/images/integral-reward@2x.png"),
          value: "0",
          label: "积分奖励",
        },
        {
          rewardType: "cost",
          key: "cost",
          flag: "3",
          // icon: require("../../../assets/images/cost-reward@2x.png"),
          value: "0.00",
          label: "费用奖励",
        },
      ],
      // 是否有奖励
      hasReward: false,
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  onLoad(params) {
    this.getReward(params.recordCode);
  },
  methods: {
    // 扫码信息展示请求
    async getReward(recordCode) {
      if (recordCode) {
        Taro.showLoading({
          title: "加载中...",
          mask: true,
        });
        const data = {
          recordCodes: [recordCode],
        };
        const response = await request.get(scan.SCAN_REBATE + '?recordCodes=' + recordCode);
        Taro.hideLoading();
        const rewardData = response
        // 如果有奖励
        if (rewardData && rewardData.length) {
          this.hasReward = true;
          this.rewardData.forEach((e) => {
            const reward = rewardData.find((r) => r.rewardType === e.key);
            e.value =
              ["redpacket", "cost"].includes(e.key)
                ? setPrecision(reward.number || 0)
                : reward.number;
          });
        }
      }
    },

    tipsClass(length, index) {
      if (length < 2) {
        return "margin-right-none";
      }
      if (length == 2 && index == 1) {
        return "margin-right-none";
      }
      if (length > 2 && (index + 1) / 3 == 1) {
        return "margin-right-none";
      }
      return "margin-right";
    },
    onBack() {
      if (process.env.TARO_ENV === "weapp") {
        Taro.redirectTo({
          url: "/views/index/index",
        });
      } else {
        window.location.href = `${window.location.origin}/terminal/index`;
      }
    },
    goPage(type) {
      if (type === 1) {
        this.onBack();
      }
    },
  },
};
</script>
