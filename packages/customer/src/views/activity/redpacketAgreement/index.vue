<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-09-12 15:43:28
 * @Description: 填写地址
-->
<template>
  <bm-layout
    class="redpacket-wrapper"
    title="红包抽奖"
    :header="true"
    :onBack="onBack"
  >
    <view class="redpacket-bg">
      <view class="rule" @tap="showDialog = true"> 活动规则 </view>

      <view class="redpacket-opend">
        <view class="redpacket-inner">
          <view
            :class="
              opened ? 'redpacket-opend-body show' : 'redpacket-opend-body'
            "
          >
            <view class="tips"> 微信红包 </view>
            <view class="amount">
              {{ amount }}
              <span>元</span>
            </view>
            <view class="tixian"> 红包已自动提现到微信零钱 </view>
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
              v-if="!showCoin && hasActivity"
            >
              继续抽奖
            </view>
          </view>
        </view>
      </view>

      <view class="dialog-rule" v-if="showDialog">
        <view class="dialog-inner">
          <view class="container">
            <view class="content">
              1 <br />
              2 <br />
              3 <br />
              4 <br />
            </view>
          </view>
          <view class="button" @tap="showDialog = false"> 我知道了 </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { turntable } from "@/api";
import "./index.scss";
import { getUrlPrames, setPrecision } from "@/utils/common";

export default {
  name: "Address",
  data() {
    return {
      opened: false,
      amount: "",
      showDialog: false,
      srcMic: require("../../../assets/music/redpacket_bgm.mp3"),

      showCoin: true,
      recordCode: "",
      activityList: "",
      hasActivity: false,
    };
  },
  onLoad(option) {
    const { recordCode, number } = option;
    this.amount = setPrecision(number);
    this.recordCode = recordCode;
    // this.activityList = activityList
    // vuex 中存储的活动列表
    const acList = this.$store.state.app.activityList;
    const rewardList = this.$store.state.app.rewardActivityList;
    if ((acList && acList.length) || (rewardList && rewardList.length)) {
      this.hasActivity = true;
    }
  },
  mounted() {},
  methods: {
    handleTouch() {
      this.opened = true;
      // 红包音效
      this.innerAudioContext = wx.createInnerAudioContext();
      this.innerAudioContext.onError((res) => {
        console.log(res, "error create createInnerAudioContext");
      });
      this.innerAudioContext.src = this.srcMic; //设置音频地址
      const timer = setTimeout(() => {
        this.innerAudioContext.play(); //播放音频
        clearTimeout(timer);
      }, 1400);
      const timer2 = setTimeout(() => {
        this.showCoin = false;
        clearTimeout(timer2);
      }, 2100);
    },
    onBack() {
      Taro.switchTab({
        url: "/pages/index/index",
      });
    },
    handleStartNext() {
      // vuex 中存储的活动列表
      const acList = this.$store.state.app.activityList;
      const rewardList = this.$store.state.app.rewardActivityList;
      // 如果有红包活动就跳转红包活动
      if (acList && acList.length) {
        Taro.redirectTo({
          url: `/views/activity/redpacket/index?recordCode=${this.recordCode}`,
        });
      }
      // 如果有抽奖活动就跳转抽奖活动
      if (rewardList && rewardList.length) {
        Taro.redirectTo({
          url: `/views/activity/luckydraw/index?recordCode=${this.recordCode}`,
        });
      }
    },
  },
};
</script>
