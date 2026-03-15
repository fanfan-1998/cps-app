<!--
 * @Author: chenlei
 * @Date: 2021-08-07 09:28:55
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-24 15:19:46
 * @Description:
-->
<template>
  <view
    :class="classNames(rootClassName, classObject, className)"
    :style="customStyle"
  >
    <view
      v-for="option in options"
      :key="option.value"
      :class="getOptionCls(option)"
      @tap="handleClick(option)"
    >
      <view class="bm-radio-button__text">
        {{ option.label }}
      </view>
      <view
        v-if="underline"
        class="bm-radio-button__underline"
      />
    </view>
  </view>
</template>

<script>
import RadioButtonGroup from "./index";
export default RadioButtonGroup
</script>
