<!--
 * @Author: chenlei
 * @Date: 2021-08-25 11:18:25
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-01 14:38:36
 * @Description:
-->
<template>
  <at-drawer class="bm-drawer"  v-bind="$attrs" :show="show" >
    <div class="title" :style="{ paddingTop: barHeight }">
      {{ title }}
    </div>
    <div class="bm-drawer-content">
      <slot></slot>
    </div>
    <div class="bm-drawer-footer" :style="{ marginBottom: bottomSafeHeight + 'px' }">
      <slot name="footer"></slot>
    </div>
  </at-drawer>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  props: {
    show: {
      type: Boolean,
      default: () => false,
    },
    title: {
      type: String,
      default: () => "",
    },
  },
  emits: ["onClose"],
  data() {
    return {
      barHeight: "",
      bottomSafeHeight: 0,
    };
  },
  mounted() {
    this.initDrawer();
  },
  methods: {
    onClose() {
      this.$emit("onClose");
    },
    initDrawer() {
      Taro.getSystemInfo({
        success: (res) => {
          const { statusBarHeight, safeArea, screenHeight } = res;
          this.barHeight = statusBarHeight + "px";
          if (process.env.TARO_ENV === "weapp") {
            if (safeArea) {
              const { bottom } = safeArea;
              if (screenHeight && bottom) {
                this.bottomSafeHeight = screenHeight - bottom;
              } else {
                this.bottomSafeHeight = 0;
              }
            }
          }
        },
      });
    },
  },
};
</script>
