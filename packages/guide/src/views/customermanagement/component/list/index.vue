<!--
 * @Author: Tang Hao
 * @Date: 2023-06-28 11:07:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:52:30
 * @Description: 
-->
<template>
  <view class="list-container">
    <view class="list-item" v-for="(item, key) in data" :key="key">
      <view class="top">
        <img :src="avater(item.shopImagePath)" class="avater" alt="" />
        <view class="info">
          <view class="name">{{ item.terminalName }}</view>
          <view class="phone">{{
            item.contacts && item.contacts.length
              ? item.contacts[0].contactPhone
              : " "
          }}</view>
        </view>
      </view>
      <view class="bottom">
        <view class="address">客户地址：</view>
        <view class="content">{{ item.terminalAddress }}</view>
      </view>
    </view>

    <view class="no-scan-record" v-if="!data.length">
      <view class="img" />
      暂无搜索结果
    </view>
  </view>
</template>

<script>
import { getBaseUrl } from "@/utils/common";
import "./index.scss";
export default {
  name: "item",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    field: {
      type: String,
      default: () => "",
    },
    onChange: {
      type: Function,
      default: function () {
        return function () {};
      },
    },
  },
  data() {
    return {
      newData: this.data,
    };
  },
  methods: {
    handleClick(val) {
      if (this.field && this.onChange) {
        this.onChange({
          [this.field]: val,
        });
      }
    },
    avater(url) {
      if (url) {
        return getBaseUrl() + "/crm-venus/v1/venus/images/" + url + ".id";
      } else {
        return process.env.IMAGES_BASE_URL + "/userAvater@2x.png";
      }
    },
  },
};
</script>
