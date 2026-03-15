<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-14 17:08:15
 * @Description: 页面头部组件
-->
<template>
  <view class="bm-labelTitle">
    <view class="bm-labelTitle-title" @tap="handleClick">
      <view class="label"></view>
      <view class="title"> {{ title }}</view>
      <view class="right"><slot name="headerRight"></slot></view>
    </view>
    <view class="bm-labelTitle-body">
      <slot />
    </view>
  </view>
</template>

<script>
import Title from "./index";
export default Title;
</script>
