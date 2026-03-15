<!--
 * @Author: NeveSto
 * @Date: 2022-09-23 14:05:59
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-28 14:00:58
 * @Description: 
-->
<template>
  <div class="item-content">
    <div class="item header">
      <div>
        {{ data.terminalName }}
      </div>
    </div>
    <div class="customer">
      <div
        v-if="data.shopImagePath"
        class="left-img"
      >
        <img
          :src="data.shopImagePath"
        >
      </div>
      <div class="right-content">
        <div class="line">
          <span>客户类型：</span>
          <span>{{ data.terminalTypeName }}</span>
        </div>
        <div>
          <span>客户地址：</span>
          <span>{{ data.terminalAddress }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
export default {
  props: {
    data: Object,
    current: Number,
  },
  methods: {},
};
</script>
