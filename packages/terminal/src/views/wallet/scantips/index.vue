<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 11:02:07
 * @Description: 红包提现提示页面
-->
<template>
  <bm-layout title="提示页面" :header="true">
    <view class="scantips">
      <view class="bm-tips">
        <view class="bm-tips-header">
          <image class="image" :src="imagesBaseUrl + '/scan-success@2x.png'" />
          <view class="text1">成功提交提现申请</view>
          <view class="text2">预计到账时间 T + 1 天 </view>
        </view>
        <view class="bm-footer-button">
          <view :class="`bm-button bm-button-border`" @tap="goPage">
            返回红包页面
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  data() {
    return {
      scanExhibitions: {},
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  created() {
    // const { router } = Taro.getCurrentInstance() as any;
    // this.scanExhibitions = JSON.parse(router?.params?.params);
  },
  mounted() {},
  methods: {
    goPage() {
      Taro.navigateBack()
      // Taro.redirectTo({
      //   url: "/views/wallet/index",
      // });
      // window.location.href = `${window.location.origin}/terminal/wallet`
    },
  },
};
</script>
