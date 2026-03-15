<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-27 16:49:11
 * @Description: 顶部导航栏
-->
<template>
  <view :class="classNames(rootClassName, className)">
    <view class="bm-modal-overlay" @tap="onClose"> </view>
    <view class="bm-modal-container" :style="containerStyle">
      <view class="bm-modal-header">
        <view v-if="title">{{ title }}</view>
        <slot v-else-if="!title" name="header"></slot>
      </view>
      <view class="bm-modal-content" :style="{ height: state._height }">
        <view class="text-content" v-if="content">{{ content }}</view>
        <slot v-else-if="!content"></slot>
      </view>
      <view class="bm-modal-footer" v-if="footer !== false">
        <slot v-if="footer" name="footer"></slot>
        <view
          v-if="!footer && isCancelText"
          class="left-button"
          @tap="handleCancel"
          @click="handleCancel"
          >{{ cancelText }}</view
        >
        <view class="line" v-if="!footer && isCancelText"></view>
        <view v-if="!footer" class="right-button" @tap="handleOk">{{ okText }}</view>
      </view>
      <view class="bm-modal-close" v-if="closable">
        <bm-icon type="bm-close" :on-click="handleClose" />
      </view>
    </view>
  </view>
</template>

<script>
import Modal from "./index";
export default Modal;
</script>
