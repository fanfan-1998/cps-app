<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-13 18:19:57
 * @Description: 
-->
<template>
  <view class="bm-list-item">
    <view :class="`form-item ${`bm-line-${lineType}`}`">
      <view class="form-item-control">
        <view class="form-item-control-box">
          <view class="left" v-if="icon || icon === ''">
            <bm-icon :type="icon" v-if="icon && icon !== ''" />
          </view>
          <view class="right">
            <view
              :class="`box ${`bm-line-${rightLineType}`} ${required && 'form-item-required'}`"
            >
              <slot></slot>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import ListItem from "./index";
export default ListItem;
</script>
