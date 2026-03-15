<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-15 10:16:58
 * @Description: 提示页面
-->
<template>
  <view class="bm-tips">
    <view class="bm-tips-header">
      <image
        class="image"
        src="../../../../assets/images/scan-success@2x.png"
      />
      <view class="text1">成功完成本次扫码</view>
      <view class="text2">累计完成扫码{{prames.boxNum || 0}}箱{{prames.bottleNum || 0}}瓶{{getname}}</view>
    </view>
    <view class="bm-tips-content">
      <view class="bm-divider"><at-divider content='获得奖励' lineColor="#DEDEDE" /></view>
      <view class="content">
        <view :class="`content-item ${tipsClass(contentData.length ,index)}`" v-for="(items, index) in contentData" :key="items.flag">
          <image class="icon" :src="items.icon" />
          <!-- <view :class="`text1 ${!items.value && 'none-amount'}`">{{ items.value }}</view> -->
          <view class="text1">{{ items.value }}</view>
          <view class="text2">{{ items.label }}</view>
        </view>
      </view>
    </view>
    <view class="bm-tips-footer">
      <view class="left" @tap='() => goPage(1)'>返回首页</view>
      <view class="right" @tap='() => goPage(2)'>继续扫码</view>
    </view>
  </view>
</template>

<script>
import BmTips from "./index";
export default BmTips;
</script>
