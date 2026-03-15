<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 14:19:28
 * @Description: 扫码提示页面
-->
<template>
  <bm-layout title="提交成功" :header="true">
    <view class="scantips">
      <bm-tips> </bm-tips>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import BmTips from "../components/tips/index.vue";
import "./index.scss";
export default {
  name: "GoodsScan",
  components: {
    "bm-tips": BmTips,
  },
  data() {
    return {
    };
  },
  created() {
  },
  mounted() {},
  methods: {},
};
</script>
