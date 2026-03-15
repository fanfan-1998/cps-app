<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-29 10:28:52
 * @Description: 外部布局
-->
<template>
  <view
    :class="classNames()"
    :style="style"
  >
    <view
      v-if="isShow"
      class="bm-navigationBar"
      :style="{ background: isBgColor ? bgColor : 'none', color: color, height: barHeight }"
    >
      <view class="navigationBar-box" :style="{ marginTop }">
        <view
          class="bm-navigationBar-left"
          @tap="goBack"
          v-if="visible"
        >
          <at-icon
            value="chevron-left"
            size="24"
            :color="color"
          />
        </view>
        <view>{{title}}</view>
      </view>
    </view>
    <view class="bm-body">
      <slot />
    </view>
    <view v-if="safeArea" class="bottom-safe-area" :style="{height: bottomSafeHeight + 'px'}"></view>
  </view>
</template>

<script>
import Layout from "./index";
export default Layout;
</script>
