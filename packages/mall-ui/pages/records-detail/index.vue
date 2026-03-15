<!--
 * @Author: Tang Hao
 * @Date: 2023-12-04 15:32:58
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-18 16:47:49
 * @Description: 
-->
<template>
  <bm-layout title="查看收货信息" :header="true">
    <view class="mall-record-detail-record">
      <view class="info-area">
        <view class="title">收货信息</view>
        <view class="row">
          <view class="label">联系人</view>
          <view class="value">{{ detailData.recipient }}</view>
        </view>
        <view class="row">
          <view class="label">联系方式</view>
          <view class="value">{{ detailData.recipientPhone }}</view>
        </view>
        <view class="row">
          <view class="label">收货地址</view>
          <view class="value">{{ detailData.recipientAddress }}</view>
        </view>
      </view>

      <view class="info-area">
        <view class="title">快递信息</view>
        <view class="row">
          <view class="label">快递公司</view>
          <view class="value">{{ detailData.logisticsCompany || "" }} </view>
        </view>
        <view class="row">
          <view class="label">快递单号</view>
          <view class="value flex-value"
            >{{ detailData.trackingNumber || "" }}
            <view v-if="detailData.trackingNumber" class="code-button" @tap="copy">复制</view>
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import {
  Layout,
} from "bm-ui/components";

export default {
  name: "records",
  props: {
    detailData: {
      type: Object,
      default: () => {}
    }
  },
  components: {
    'bm-layout': Layout,
  },
  // onLoad(options) {
  //   console.log(options);
  //   this.detailData = {
  //     ...options,
  //   };
  // },
  data() {
    return {
      // detailData: {},
    };
  },
  methods: {
    // 复制兑换码
    copy() {
      console.log("复制兑换码");
      Taro.setClipboardData({
        data: this.detailData.trackingNumber,
        success: function (res) {
          Taro.getClipboardData({
            success: function (res) {
              // 提示用户已成功
              Taro.showToast({
                title: "复制成功",
                icon: "success",
                duration: 3000,
              });
            },
          });
        },
      });
    },
  },
};
</script>
