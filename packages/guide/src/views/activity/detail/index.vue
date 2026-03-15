<!--
 * @Author: Tang Hao
 * @Date: 2023-05-17 10:40:42
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:52:24
 * @Description: 
-->
<template>
  <bm-layout title="活动详情" :header="true" class="activity-box">
    <div class="detail-box">
      <div class="title">
        <div class="title-icon-box">
          <span class="title-icon"></span>
        </div>
        <div class="title-text">博智第一季度导购扫码活动</div>
      </div>
      <view class="headImg">
        <img
          :src="imagesBaseUrl + '/activityHeadBg@2x.png'"
          mode="aspectFit"
          alt=""
        />
      </view>
      <div class="partake-box">
        <span class="dashed-line"></span>
        <view class="partake-text">
          已参与人数：<span class="partake-num">188</span>
        </view>
      </div>
      <div class="timeParm">
        <view class="timeParm-item">
          <span class="time-icon dataTime"></span>
          <view class="text">活动时间：</view>
          <view class="text">2022-01-01 至 2022-10-15</view>
        </view>
        <view class="timeParm-item">
          <span class="time-icon dataTime"></span>
          <view class="text">参与时间：</view>
          <view class="text">2022-01-01 至 2022-10-15</view>
        </view>
        <view class="timeParm-item">
          <span class="time-icon creatTime"></span>
          <view class="text blue-text">创建时间：</view>
          <view class="text blue-text">2022-01-01 10:00:00</view>
        </view>
      </div>
      <div class="line-box">
        <span class="dashed-line"></span>
        <span class="circle-left"></span>
        <span class="circle-right"></span>
      </div>
      <div class="activityInfo">
        <view class="infoTitle">
          <span class="infoTitle-icon"></span>
          活动说明
        </view>
        <view class="infoContent">
          导购只要扫第八代五粮液箱码即可获得积分奖励消费者扫盖内码后导购可获得反向奖励
        </view>
      </div>
    </div>
    <div class="addActivity">
      <view class="addActivityBtn" @tap="addActivity">确认参与</view>
    </div>
    <bm-modal
      title="提示"
      :visible="isPartake"
      :maskClosable="false"
      okText="返回列表"
      :on-ok="onOk"
      :onCancel="onCancel"
      :closable="false"
      content="活动参与成功"
    />
  </bm-layout>
</template>

<script>
import "./index.scss";
export default {
  name: "activityDetail",
  data() {
    return {
      isPartake: false,
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  methods: {
    addActivity() {
      this.isPartake = true
    },
    // 弹出框事件
    onOk() {
      this.isPartake = false;
    },
    onCancel() {
      this.isPartake = false;
    },
  },
};
</script>