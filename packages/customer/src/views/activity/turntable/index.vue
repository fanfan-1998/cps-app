<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:46:55
 * @Description: 填写地址
-->
<template>
  <bm-layout class="turntable-wrapper" title="抽奖" :header="true">
    <view class="turntable">
      <view class="lucky-wheel">
        <LuckyWheel
          ref="myLucky"
          width="600rpx"
          height="600rpx"
          :prizes="prizes"
          :blocks="blocks"
          :buttons="buttons"
          @start="startCallback"
          @end="endCallback"
        ></LuckyWheel>
      </view>

      <view class="balance-time"> 剩余抽奖 {{ time }} 次 </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { turntable } from "@/api";
import "./index.scss";
import { getUrlPrames } from "@/utils/common";
import { LuckyWheel } from "@lucky-canvas/taro/vue";

const thanksImg = {
  src: process.env.IMAGES_BASE_URL + "/turntable/thanks.png",
  width: "30%",
  top: "30%",
};
const phoneImg = {
  src: process.env.IMAGES_BASE_URL + "/turntable/phone.png",
  width: "30%",
  top: "30%",
};
const earPhoneImg = {
  src: process.env.IMAGES_BASE_URL + "/turntable/earPhone.png",
  width: "30%",
  top: "30%",
};
const catImg = {
  src: process.env.IMAGES_BASE_URL + "/turntable/cat.png",
  width: "30%",
  top: "30%",
};

export default {
  name: "Address",
  components: {
    LuckyWheel,
  },
  data() {
    return {
      time: 1,
      blocks: [
        {
          padding: "20px",
          imgs: [
            {
              src: "https://mfile.rrxiu.net/g2/c1/2022/11/30/1669790829942.png@!user_image_800x1",
              width: "100%",
              height: "100%",
            },
          ],
        },
      ],
      prizes: [
        { fonts: [{ text: "手机", top: "1%" }], background: "#fffbf9", imgs: [phoneImg] },
        { fonts: [{ text: "谢谢参与", top: "1%" }], background: "#fff1eb", imgs: [thanksImg] },
        { fonts: [{ text: "耳机", top: "1%" }], background: "#fffbf9", imgs: [earPhoneImg] },
        { fonts: [{ text: "谢谢参与", top: "1%" }], background: "#fff1eb", imgs: [thanksImg]},
        { fonts: [{ text: "猫咪", top: "1%" }], background: "#fffbf9", imgs: [catImg] },
        { fonts: [{ text: "谢谢参与", top: "1%" }], background: "#fff1eb", imgs: [thanksImg] },
      ],
      buttons: [
        {
          radius: "50px",
          imgs: [
            {
              src: "https://mfile.rrxiu.net/g2/c1/2022/11/30/1669790829845.png@!user_image_800x1",
              width: "100%",
              top: "-130%",
            },
          ],
        },
      ],
    };
  },

  mounted() {},
  methods: {
    // 点击抽奖按钮会触发star回调
    startCallback() {
      // 调用抽奖组件的play方法开始游戏
      this.$refs.myLucky.play();
      // 模拟调用接口异步抽奖
      setTimeout(() => {
        // 假设后端返回的中奖索引是0
        const index = 3;
        // 调用stop停止旋转并传递中奖索引
        this.$refs.myLucky.stop(index);
      }, 3000);
    },
    // 抽奖结束会触发end回调
    endCallback(prize) {
      console.log(prize);
    },
  },
};
</script>
