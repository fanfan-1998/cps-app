<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-19 10:08:38
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="提示页面" :header="true">
    <view class="scantips">
      <bm-tips :prames="scanExhibitions"> </bm-tips>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import BmTips from "../components/tips/index.vue";
import "./index.scss";
export default {
  name: "GoodsScan",
  components: {
    "bm-tips": BmTips,
  },
  data() {
    return {
      scanExhibitions: {}
    };
  },
  created() {
    const { router } = Taro.getCurrentInstance() as any;
    this.scanExhibitions = JSON.parse(router?.params?.params);
  },
  mounted() {},
  methods: {},
};
</script>
