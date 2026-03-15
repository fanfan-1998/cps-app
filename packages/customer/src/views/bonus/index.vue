<!--
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-07 10:51:00
 * @Description: 抽奖
-->
<template>
  <div class="page-wrapper">
    <div class="redpack-title"></div>
    <view class="record" @tap="() => goRecords()">中奖记录</view>
    <div id="redpack"></div>
    <view v-if="unpackLoop" class="openbtn" @tap="() => openRedpack()"></view>
    <view
      v-if="!unpackLoop"
      class="finishbtn"
      @tap="() => finishRedpack()"
    ></view>
    <div v-if="showReward" class="reward">
      <div class="title">恭喜您获得红包</div>
      <div class="num">5.20</div>
      <div class="tips">——已存入您的钱包——</div>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss";
import { scan } from "@/api";
import { mapState } from "vuex";

let act = 0;

// 兼容性处理
window.requestAnimFrame = (function () {
  return (
    window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    window.oRequestAnimationFrame ||
    window.msRequestAnimationFrame ||
    function (callback, element) {
      window.setTimeout(callback, 1000 / 60);
    }
  );
})();

export default {
  name: "Index",
  data() {
    return {
      unpackLoop: true,
      showReward: false
    };
  },
  computed: mapState({
    app: (state) => state.app,
    userInfo: (state) => state.userInfo,
  }),
  mounted() {
    // this.waitToUnpack()
  },

  methods: {
    waitToUnpack() {
      if (act >= 8) act = 0;
      let redpack = document.querySelector("#redpack");
      redpack.style.position = "relative";
      redpack.style.height = "90vh";
      redpack.style.background = `url('/static/images/unpack_0${act}.png') no-repeat`;
      redpack.style.backgroundSize = "100% 100%";
      act++;
      requestAnimFrame(this.waitToUnpack, redpack);
    },
    async openRedpack() {
      const _this = this;
      const { scanInfo } = this.app;
      const { loginUserToken, nickName, phone } = this.userInfo;
      if (scanInfo.barCode) {
        const par = {
          ...scanInfo.scanLocation, // 扫码位置
          enterType: scanInfo.enterType,
          scanType: scanInfo.scanType,
          barCode: scanInfo.barCode,
          consumerScanCodeDto: {
            externalId: loginUserToken,
            nickname: nickName,
            participatorType: "consumer", // 参与者类型：(c-经销商，terminal-终端用户，consumer-消费者)
            phone: '18228329236',
          },
        };
        const res = await request.post(scan.SCANCODE, par);
      }
      let redpack = document.querySelector("#redpack");
      redpack.id = "packing";
      setTimeout(() => {
        this.showReward = true;
      }, 1000);
      setTimeout(() => {
        this.unpackLoop = false;
      }, 2000);
    },
    finishRedpack() {
      let redpack = document.querySelector("#packing");
      redpack.id = "redpack";
      this.unpackLoop = true;
      this.showReward = false;
    },

    goRecords() {
      Taro.navigateTo({
        url: "/views/records/index",
      });
    },
  },
};
</script>
