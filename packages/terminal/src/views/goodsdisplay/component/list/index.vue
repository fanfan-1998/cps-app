<!--
 * @Author: chenlei
 * @Date: 2021-08-12 17:08:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-17 13:55:43
 * @Description:
-->
<template>
  <view class="goodsdisplay-list">
    <!-- <view class="active"
      ><view>活动说明</view
      ><image class="icon" src="../../../../assets/images/activity-desc@2x.png"
    /></view> -->
    <bm-title
      class="scanrecord-item"
      :title="item.taskName"
      v-for="(item, index) in dataSourse"
      :key="index"
      :onClick="() => goPage(item)"
    >
      <template  v-slot:headerRight>
        <at-icon value="chevron-right" size="30" color="#B9B9B9" />
      </template>
      <view class="content"  @click="goPage(item)">

        <view  class="row-item spaceBetween">
          <view class="left">执行时间段 </view>
          <view>{{item.taskStartTime.slice(0, 11) }} ~ {{item.taskEndTime.slice(0, 11)}} </view>
        </view>

        <view class="row">
          <view  class="line-box">
            <view class="line-wrap">
              <view class="line bm-line-solid"></view>
              <view class="left-cir"></view>
              <view class="right-cir"></view>
            </view>
          </view>
        </view>

        <view class="row-item flexEnd" v-if="listType === 0 || listType === 3">
          <view class="button-sxg"
                :class="{'disabled:': item.openStatus !== '去执行' && item.openStatus !== '重新提交' }">{{item.openStatus}}</view>
        </view>
      </view>
    </bm-title>
  </view>
</template>

<script>
import GoodsdisplayList from "./index";
export default GoodsdisplayList;
</script>


