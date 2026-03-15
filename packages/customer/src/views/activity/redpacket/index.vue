<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-07 11:23:37
 * @Description: 填写地址
-->
<template>
  <bm-layout
    class="redpacket-wrapper"
    title="红包抽奖"
    :header="true"
    :onBack="onBack"
  >
    <view
      class="redpacket-bg"
      :style="{ background: 'url(' + backgroundImg + ')' }"
    >
      <view class="exit" @tap="onBack"> 返回 </view>

      <view class="rule" @tap="showDialog = true"> 活动规则 </view>

      <view class="redpacket-opend">
        <view class="redpacket-inner">
          <view
            :class="
              opened ? 'redpacket-opend-body show' : 'redpacket-opend-body'
            "
          >
            <view v-if="hasReward" class="tips"> 微信红包 </view>
            <view v-if="hasReward" class="amount">
              {{ amount }}
              <span>元</span>
            </view>
            <view v-if="hasReward" class="tixian">
              红包已自动提现到微信零钱
            </view>

            <view v-if="!hasReward" class="tips">很遗憾，未中奖！</view>
          </view>
        </view>
      </view>

      <view class="redpacket-up-one">
        <view class="redpacket-inner">
          <view
            :class="
              opened ? 'redpacket-body redpacket-body-leave' : 'redpacket-body'
            "
          ></view>
          <view
            :class="
              opened ? 'redpacket-cap redpacket-cap-leave' : 'redpacket-cap'
            "
          ></view>
          <view
            v-if="showCoin"
            :class="opened ? 'redpacket-coin coin-leave' : 'redpacket-coin'"
            @tap="handleTouch"
          ></view>

          <view class="button-area">
            <view
              class="next-one"
              @tap="handleStartNext"
              v-if="
                jumpToNextActivity || 
                ((!showCoin && currentIndex < activityList.length) ||
                (!showCoin && hasActivity))
              "
            >
              继续抽奖
            </view>
          </view>
        </view>
      </view>

      <view class="dialog-rule" v-if="showDialog">
        <view class="dialog-inner">
          <view class="container">
            <view class="content" v-html="currentRule"></view>
          </view>
          <view class="button" @tap="showDialog = false"> 我知道了 </view>
        </view>
      </view>

      <view class="activity-number" v-if="activityList.length">
        可参与活动 {{ activityList.length }} 个, 当前第
        {{ currentIndex }} 个活动。
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { scan } from "@/api";
import "./index.scss";
import { getUrlPrames, setPrecision } from "@/utils/common";
import { getBaseUrl } from "util";

export default {
  name: "Address",
  data() {
    return {
      opened: false,
      amount: "0.00",
      showDialog: false,
      srcMic: require("../../../assets/music/redpacket_bgm.mp3"),

      showCoin: true,
      // 防止连点
      clickOpen: false,
      // 可参与的活动列表
      activityList: [],
      // 当前活动 背景图
      backgroundImg:
        process.env.IMAGES_BASE_URL + "/activity-redpacket-bg-new.png",
      // 当前活动 规则
      currentRule: "",
      // 当前活动
      currentIndex: 1,
      // 活动码
      recordCode: "",
      // 是否中奖
      hasReward: false,

      // innerAudioContext
      innerAudioContext: null,
      // 是否还存在抽奖活动
      hasActivity: false,
      // 如果当前活动参与不了，则跳到下一个活动
      jumpToNextActivity: false
    };
  },
  onLoad(option) {
    const { recordCode, activityList } = option;
    // vuex 中存储的活动列表
    const arr = this.$store.state.app.activityList;
    // 抽奖活动
    const rewardList = this.$store.state.app.rewardActivityList;
    if (rewardList && rewardList.length) {
      this.hasActivity = true;
    }
    console.log(arr);
    // const arr = JSON.parse(decodeURIComponent(activityList));
    // this.amount = setPrecision(number || 0)
    this.activityList = [...arr];
    this.recordCode = recordCode;
    if (arr.length) {
      const firstActivity = this.activityList[0];
      firstActivity.fileCode;
      if (firstActivity.fileCode) {
        firstActivity.fileCode.includes("http")
          ? (this.backgroundImg = firstActivity.fileCode)
          : (this.backgroundImg = getBaseUrl() + firstActivity.fileCode);
      }

      this.currentRule = firstActivity.triggerRule;
      this.currentIndex = 1;
    }
  },
  // 页面卸载生命周期 将store 活动信息清除
  onUnload() {
    this.$store.commit("storeActivityList", []);
  },
  mounted() {
    this.innerAudioContext = wx.createInnerAudioContext();
    this.innerAudioContext.onError((res) => {
      console.log(res, "error create createInnerAudioContext");
    });
    this.innerAudioContext.src = this.srcMic; //设置音频地址
  },
  methods: {
    async handleTouch() {
      if (this.activityList.length === 0) {
        Taro.showToast({
          title: "当前无可参与活动",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      if (this.clickOpen) {
        return;
      }
      this.clickOpen = true;
      const activity = this.activityList[this.currentIndex - 1];
      Taro.showLoading({
        title: "开奖中...",
        mask: true,
      });
      try {
        const response = await request.post(scan.SCAN_REWARD, {
          activityCode: activity.triggerObject,
          recordCode: this.recordCode,
        });
        const redpacket = response.filter((e) => e.rewardType === "redpacket");
        let number = 0;
        redpacket.forEach((item) => {
          number = number + item.number;
        });
        this.amount = setPrecision(number || 0);
        this.hasReward = true;
        Taro.hideLoading();
        this.openRedPacket();
      } catch (e) {
        const data = e.data;
        if (data.code == 701) {
          Taro.hideLoading();
          Taro.hideToast();
          this.hasReward = false;
          this.openRedPacket();
        } else if (data.message === '活动已参与!') {
          // 当前已经没有奖励可以开奖了，如果有多个活动则 可以进行到下一个活动
          if (this.currentIndex < this.activityList.length) {
            this.jumpToNextActivity = true
          }
          Taro.hideLoading();
          this.clickOpen = false
          Taro.showToast({
            title: data.message,
            icon: "none",
            duration: 3000,
          });
        } else {
          Taro.hideLoading();
          this.clickOpen = false
          Taro.showToast({
            title: data.message,
            icon: "none",
            duration: 3000,
          });
        }
      }
    },
    onBack() {
      Taro.switchTab({
        url: "/pages/index/index",
      });
    },
    // 开红包操作
    openRedPacket() {
      // 红包音效
      this.opened = true;
      const timer = setTimeout(() => {
        this.innerAudioContext.play(); //播放音频
        clearTimeout(timer);
      }, 1400);
      const timer2 = setTimeout(() => {
        this.showCoin = false;
        clearTimeout(timer2);
      }, 2100);
    },
    // 下一个
    handleStartNext() {
      // 红包活动抽奖
      if (this.currentIndex < this.activityList.length) {
        this.clickOpen = false;
        this.opened = false;
        this.showCoin = true;
        this.currentIndex < this.activityList.length ? this.currentIndex++ : "";
        this.jumpToNextActivity = false
        const firstActivity = this.activityList[this.currentIndex - 1];
        if (firstActivity.fileCode) {
          firstActivity.fileCode.includes("http")
            ? (this.backgroundImg = firstActivity.fileCode)
            : (this.backgroundImg = getBaseUrl() + firstActivity.fileCode);
        }
        this.currentRule = firstActivity.triggerRule;
      } else {
        // 跳转抽奖活动
        Taro.redirectTo({
          url: `/views/activity/luckydraw/index?recordCode=${this.recordCode}`,
        });
      }
    },
  },
};
</script>
