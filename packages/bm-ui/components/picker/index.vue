<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-23 18:22:59
 * @Description: 页面头部组件
-->
<template>
  <div
    :class="classNames(rootClassName, classObject, className)"
    :style="customStyle"
  >
    <picker
      v-bind="props"
      :value="formatStr"
      @change="handleChange"
    >
      <view class="bm-picker-box">
        <view class="box-value">
          {{ formatStr }}
        </view>
        <bm-icon type="bm-down" />
      </view>
    </picker>
  </div>
</template>

<script>
import Picker from "./index";
export default Picker
</script>
