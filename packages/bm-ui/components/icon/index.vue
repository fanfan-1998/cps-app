<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-11 16:05:47
 * @Description: 页面头部组件
-->
<template>
  <span
    :class="icon"
    :style="customStyle"
    @tap="handelOnClick"
    @click="handelOnClick"
  />
</template>

<script>
import Icon from "./index";
export default Icon
</script>
