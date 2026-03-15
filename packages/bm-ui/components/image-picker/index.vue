<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 20:03:15
 * @Description: 页面头部组件
-->
<template>
  <view class="bm-image-picker">
    <view class="bm-image-picker-title" v-if="title">
      <view :class="`title ${required && 'form-item-required'}`">{{
        title
      }}</view>
    </view>
    <view class="bm-image-picker-body">
      <!-- <image class="image" src="../../assets/images/upload-img@2x.png" /> -->
      <view :class="rootCls" :style="customStyle">
        <view
          v-for="(row, i) in matrix.data"
          class="at-image-picker__flex-box"
          :key="i + 1"
        >
          <template v-for="(item, j) in row">
            <view
              v-if="item.url"
              class="at-image-picker__flex-item"
              :key="`img${i * length + j}`"
            >
              <view class="at-image-picker__item">
                <view
                  class="at-image-picker__remove-btn"
                  @tap="handleRemoveImg(i * length + j)"
                  v-if="!disabled"
                ></view>
                <image
                  class="at-image-picker__preview-img"
                  :mode="mode"
                  :src="item.url"
                  @tap="handleImageClick(i * length + j)"
                />
              </view>
            </view>
            <view
              v-if="getDisabled(item)"
              class="at-image-picker__flex-item"
              :key="`btn${i * length + j}`"
            >
              <!-- <view
                v-if="item.type === 'btn'"
                class="at-image-picker__item at-image-picker__choose-btn"
                @tap="chooseFile"
              >
                <view class="add-bar"></view>
                <view class="add-bar"></view>
              </view> -->
              <view class="bm-image bm-image-border" v-if="!uploadIcon && item.type === 'btn' && showNum > matrix.isImageLength"
                @tap="chooseFile">
                <view class="add">+</view>
                <view class="text">上传图片</view>
              </view>
              <image
                class="bm-image"
                :src="uploadIcon"
                v-if="uploadIcon && item.type === 'btn' && showNum > matrix.isImageLength"
                @tap="chooseFile"
              />
            </view>
          </template>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import ImagePicker from "./index";
export default ImagePicker;
</script>
