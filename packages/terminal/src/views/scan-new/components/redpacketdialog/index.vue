<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:58:40
 * @Description: 扫码提示页面
-->
<template>
  <view
    v-if="visible"
    class="redpacket-dialog"
    style="height: calc(100vh - 88px); top: 88px"
  >
    <view class="scan-middle">
      <view v-if="opened" class="close" @tap="handleEnd"> 结束开箱 </view>
      <view v-if="opened" class="open-button open-button-opened"> </view>
      <view @tap="handleOpen" v-else class="open-button open-button-animation">
      </view>
      <view v-if="opened" class="reward reward-animation">
        ¥
        <view class="number">{{ amount }}</view>
        元
      </view>
      <view v-if="opened" class="tips">
        <view> 红包已自动提现，请到微信零钱包查看。 </view>
      </view>

      <view v-if="opened" class="reward-button">
        <view class="button" @tap="goPage"> 继续开箱 </view>
      </view>
    </view>
  </view>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";

export default {
  name: "scanmiddlepage",
  props: {
    amount: {
      type: String || Number,
      default: "0.00",
    },
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      opened: false,
      innerAudioContext: null,
      srcMic: process.env.IMAGES_BASE_URL + '/music/redpacket_bgm.mp3'
    };
  },

  methods: {
    goPage() {
      this.$emit("next");
      this.$nextTick(() => {
        this.opened = false;
      });
    },
    handleOpen() {
      this.opened = !this.opened;
      
      this.innerAudioContext = wx.createInnerAudioContext();
      this.innerAudioContext.onError( (res) => {
        console.log(res, 'error create createInnerAudioContext')
      })
 
      this.innerAudioContext.src = this.srcMic //设置音频地址
      this.innerAudioContext.play(); //播放音频

      this.$emit("open");
    },
    handleEnd() {
      this.$emit("end");
    },
  },
};
</script>
