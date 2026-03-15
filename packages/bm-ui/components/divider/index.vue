<!--
 * @Author: your name
 * @Date: 2021-09-02 17:29:51
 * @LastEditTime: 2024-01-10 10:55:31
 * @LastEditors: Tang Hao
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/bm-ui/components/divider/index.vue
-->
<template>
  <view
    :class="classNames('at-divider bm-divider', className)"
    :style="mergeStyle(rootStyle, customStyle)"
  >
    <view class="at-divider__content" :style="fontStyle" @tap="handleClick">
      <slot>
        {{ content }}
      </slot>
    </view>
    <view class="at-divider__line" :style="lineStyle" />
  </view>
</template>

<script lang="ts">
import BmDivider from './index'
export default BmDivider
</script>
<style lang="scss">
.at-divider__content {
  z-index: 1 !important;
}
.at-divider__line {
  z-index: 0 !important;
}
</style>
