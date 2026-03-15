<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:57:43
 * @Description: 提示页面
-->
<template>
  <view class="bm-tips">
    <view class="bm-tips-header">
      <image
        class="image"
        :src="imagesBaseUrl + '/scan-success@2x.png'"
      />
      <view class="text1">提交成功</view>
    </view>
    <view class="bm-footer-button">
      <view :class="`bm-button bm-button-border`" @tap="goPage">
        返回意见反馈列表
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import "./index.scss";
export default {
  name: "Tips",
  data() {
    return {
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    }
  },
  methods: {
    goPage() {
      this.$taro.redirectTo({
        url: "/views/feedback/index?",
      });
    },
  },
};
</script>
