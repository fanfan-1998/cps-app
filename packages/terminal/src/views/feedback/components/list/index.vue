<!--
 * @Author: liyang
 * @Date: 2021-08-12 17:08:46
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 19:58:18
 * @Description:
-->
<template>
  <view class="feedback-list">
    <view class="list-itme" v-for="(item, index) in config.data" :key="index" @tap="() => goPage(item)">

      <view class="content">
        <view class="content-item">
          <view class="left">提交编码:<view class="text">{{item.feedbackCode || '-'}}</view></view>
<!--          <view class="right">-->
<!--            <span :class="item.colorType">{{item.statusName}}</span><view class="icon"><bm-icon type="bm-right-line" /></view>-->
<!--          </view>-->
        </view>
        <view class="content-item">
          <view class="left">提交时间:<view class="text">{{item.createTime || '-'}}</view></view>
        </view>
        <view class="content-item" v-if="item.handleStatus === 'deal_with'">
          <view class="left">处理时间:<view class="text">{{item.reviewDate || '-'}}</view></view>
        </view>
        <view class="content-item">
          <view class="left">意见描述:<view class="text">{{item.description || '-'}}</view></view>
        </view>
      </view>

    </view>
  </view>
</template>

<script>
import FeedbackList from "./index";
export default FeedbackList;
</script>
