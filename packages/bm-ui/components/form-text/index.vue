<!--
 * @Author: liyang
 * @Date: 2021-08-25 10:42:06
 * @LastEditTime: 2021-10-21 14:23:32
 * @LastEditors: Please set LastEditors
 * @Description: 表单文本控件  用于表单查看显示
 * @FilePath: /cps-h5/src/components/form-text/index.vue
-->
<template>
  <view :class="classNames(rootClassName, this.className)">
    <view class="bm-form-item-text">{{showText}}</view>
  </view>
</template>

<script>
import FormText from "./index";
export default FormText;
</script>
