<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-25 15:04:30
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="有红包" :header="true">
    <view class="scan-middle">
      <view class="reward">
        {{ reward }}
      </view>

      <view class="reward-button">
        <view class="button" @tap="goPage"> 收 下 </view>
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
    };
  },

  onLoad(option) {
    console.log(option);
    const { reward, recordCode, back } = option;
    if (reward) {
      this.reward = setPrecision(reward);
      this.recordCode = recordCode;
      this.pageBack = back;
    }
  },
  mounted() {},
  methods: {
    goPage() {
      if (process.env.TARO_ENV === "weapp") {
        if (this.pageBack) {
          Taro.navigateBack()
        } else {
          Taro.redirectTo({
            url: `/views/scan/scan-information/index?recordCode=${this.recordCode}`,
          });
        }
      } else {
        // window.location.href = `${window.location.origin}/terminal/scan/scanrecord`;
      }
    },
  },
};
</script>
