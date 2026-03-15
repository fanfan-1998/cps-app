<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-18 17:30:03
 * @Description: 页面头部组件
-->
<template>
  <view :class="classNames(rootClassName, className)" @tap="handelOnClick"><slot /></view>
</template>

<script>
import Button from "./index";
export default Button
</script>
