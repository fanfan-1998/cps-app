<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: 李洋
 * @LastEditTime: 2021-08-10 18:56:33
 * @Description: 密码输入框组件
-->
<template>
  <view class="input-password">
    <input
      class="password"
      :type="inputType"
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
