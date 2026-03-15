<!--
 * @Author: 李洋
 * @Date: 2021-08-13 11:44:34
 * @LastEditors: 李洋
 * @LastEditTime: 2021-08-13 13:56:13
 * @Description: 提示
-->
<template>
  <view v-if="state._isOpened" :class="rootCls">
    <view v-if="hasMask" class="bm-toast__overlay" @tap="close" />
    <view :class="bodyClass" :style="customStyle" @tap="handleClick">
      <view class="bm-toast-body-content">
        <view v-if="realImg" class="toast-body-content__img">
          <image class="image" :src="realImg" />
        </view>
        <view v-if="isRenderIcon" class="toast-body-content__icon">
          <view :class="iconClass" />
        </view>
        <view v-if="text" class="toast-body-content__info">
          <view>{{ text }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import BmToast from "./index";
export default BmToast;
</script>
