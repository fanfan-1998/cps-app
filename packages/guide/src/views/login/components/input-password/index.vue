<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-13 15:23:08
 * @Description: 密码输入框组件
-->
<template>
  <view class="input-password">
    <input
      v-if="inputType === 'password'"
      class="password"
      type="password"
      :maxlength="20"
      placeholder="请输入密码"
      :value="value"
      @input="handleChange"
    />
    <input
      v-if="inputType === 'text'"
      class="password"
      type="text"
      :maxlength="20"
      placeholder="请输入密码"
      :value="value"
      @input="handleChange"
    />
    <image class="eye-icon" :src="eyeIcon" @tap="setVisibility" />
    <!-- <bm-icon class="eye-icon" :type="eyeIcon" @tap="setVisibility" /> -->
    <!-- <at-icon
      class="eye-icon"
      value="eye"
      size="22"
      :onClick="setVisibility"
    ></at-icon> -->
  </view>
</template>

<script>
import InputPassword from "./index";
export default InputPassword;
</script>
