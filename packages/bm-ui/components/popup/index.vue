<!--
 * @Author: Tang Hao
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-26 17:35:43
 * @Description: 弹出层
-->
<template>
  <view :class="classNames(rootClassName, className)">
    <view class="bm-popup-overlay" @tap="showClose ? onClose : ''"> </view>
    <view class="bm-popup-container">
      <bm-icon class="bm-popup-close" v-if="showClose" type="bm-close" :on-click="handleClose" />
      <view class="bm-popup-content" :style="{'height': height}">
        <slot ></slot>
      </view>
    </view>
  </view>
</template>

<script>
import Modal from "./index";
export default Modal;
</script>
