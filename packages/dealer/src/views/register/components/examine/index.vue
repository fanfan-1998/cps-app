<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-20 15:32:46
 * @Description: 审核列表状态
-->
<template>
  <view class="bm-examine-wrapper">
    <view class="bm-examine-box" v-if="data.length">
      <view class="bm-examine-container">
        <view class="bm-examine">
          <view
            class="bm-examine-item"
            v-for="(item, index) in data"
            :key="index"
          >
            <view class="item-box">
              <view class="left">{{ item.label }}:</view>
              <view class="right">{{ item.value }}</view>
            </view>
          </view>
        </view>
        <view class="footer">
          <view class="bm-button-line" @tap="onClick">{{
            status === 3 ? "重新编辑" : "查看详情"
          }}</view>
        </view>
      </view>
      <view class="bm-examine-status">
        <image class="img" :src="statusImg" />
      </view>
    </view>
    <view class="bm-examine-footerbtn" v-if="status == 2">
      <view :class="`bm-button bm-button-linear`" @tap="goPage"> 去登陆 </view>
    </view>
  </view>
</template>

<script>
import Examine from "./index";
export default Examine;
</script>
