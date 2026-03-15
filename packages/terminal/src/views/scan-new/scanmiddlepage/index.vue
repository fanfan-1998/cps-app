<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-13 09:43:21
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="有红包" :header="true">
    <view class="scan-middle">
      <view v-if="opened" class="close" @tap="handleEnd"> 结束开箱 </view>
      <view v-if="opened" class="open-button open-button-opened"> </view>
      <view @tap="handleOpen" v-else class="open-button open-button-animation">
      </view>
      <view v-if="opened" class="reward reward-animation">
        ¥
        <view class="number">{{ reward }}</view>
        元
      </view>
      <view v-if="opened" class="tips">
        <view> 红包已自动提现，请到微信零钱包查看。 </view>
      </view>

      <view v-if="opened" class="reward-button">
        <view class="button" @tap="goPage"> 继续开箱 </view>
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { setPrecision } from "@/utils/common";
import "./index.scss";

export default {
  name: "scanmiddlepage",
  data() {
    return {
      reward: "0",
      recordCode: "",
      pageBack: false,
      opened: false,
      innerAudioContext: null,
      srcMic: require('../../../assets/music/redpacket_bgm.mp3')
    };
  },

  onLoad(option) {
    const { reward, recordCode, back } = option;
    if (reward) {
      this.reward = setPrecision(reward);
      this.recordCode = recordCode;
      this.pageBack = back;
    }
  },
  mounted() {},
  onUnload() {
    this.innerAudioContext && this.innerAudioContext.pause();//暂停音频
    this.innerAudioContext = null
  },
  methods: {
    goPage() {
      if (process.env.TARO_ENV === "weapp") {
        this.$store.commit('continueUnpacking', true)
        Taro.navigateBack();
      } else {
        // window.location.href = `${window.location.origin}/terminal/scan/scanrecord`;
      }
    },
    handleOpen() {
      this.opened = !this.opened;
      // 红包音效
      this.innerAudioContext = wx.createInnerAudioContext();
      this.innerAudioContext.onError( (res) => {
        console.log(res, 'error create createInnerAudioContext')
      })
      this.innerAudioContext.src = this.srcMic //设置音频地址
      this.innerAudioContext.play(); //播放音频

    },
    handleEnd() {
      Taro.redirectTo({
        url: '/pages/index/index'
      });
    },
  },

};
</script>
