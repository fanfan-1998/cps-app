<!--
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-14 14:43:13
 * @Description:
-->
<template>
  <bm-layout class="bm-layout-mall">
    <layout-top />
    <layout-content />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import LayoutTop from "./components/top/index.vue";
import LayoutContent from "./components/content/index.vue";
import "./index.scss";
import { isJumpMall } from "@/utils/common";

export default {
  name: "Home",
  components: {
    "layout-top": LayoutTop,
    "layout-content": LayoutContent,
  },
  data() {
    return {

    };
  },
  created() {
    isJumpMall();
  },
  onReady() {
    Taro.eventCenter.trigger("onPageReady");
  },
};
</script>
