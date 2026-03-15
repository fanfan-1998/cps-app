<!--
 * @Author: chenlei
 * @Date: 2021-08-09 09:09:58
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-08 14:36:48
 * @Description:
-->
<template>
  <div class="top-chart-wraper">
    <!-- <div class="content singel" v-if="isSingel">
      <div class="top">{{summaryData.standardBox}}</div>
      <div class="bottom">扫码标箱数</div>
    </div>
    <div class="content" v-else>
      <div class="left">
        <div class="top">{{summaryData.standardBottle}}</div>
        <div class="bottom">扫码标瓶数</div>
      </div>
      <div class="right">
        <div class="top">{{summaryData.standardBox}}</div>
        <div class="bottom">扫码标箱数</div>
      </div>
    </div> -->
    <div class="content" v-for="(item, index) in data" :key="index">
      <div :class="`top ${item.className}`">
        <span class="num">{{ item.standardBox }}</span
        >箱<span class="num">{{ item.standardBottle }}</span
        >盒
      </div>
      <div class="bottom">{{ item.title }}</div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
export default {
  name: "TopChart",
  props: {
    isSingel: {
      type: Boolean,
      default: () => false
    },
    summaryData: {
      type: Object,
      default: () => { }
    },
    data: {
      type: Array,
      default: () => []
    }
  }
};
</script>
