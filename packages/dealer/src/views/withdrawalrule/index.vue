<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-27 11:59:32
 * @Description: 提现规则
-->
<template>
  <bm-layout title="提现规则" :header="true">
    <view class="withdrawalrule-wrap">
      <view class="withdrawalrule">
        <view class="header">
          <view class="sp1"></view>
          <view class="sp2">经销商红包提取说明</view>
          <view class="sp3"></view>
        </view>
        <view class="line-box">
          <view class="line-wrap">
            <view class="line bm-line-solid"></view>
            <view class="left-cir"></view>
            <view class="right-cir"></view>
          </view>
        </view>
        <view class="content">
          <rich-text
            :nodes="text"
            space="ensp"
          />
        </view>
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { wallet } from "@/api";
import "./index.scss";

export default {
  name: "Withdrawalrule",
  data() {
    return {
      text: ''
    };
  },
  created() {
    this.getList();
  },
  methods: {
    async getList() {
      const _this = this;
      const res = await request.get(wallet.DESCRIPTION)
      res.map(v => {
        const item = v;
        if (item.type === "1") {
          this.text = item.description;
        }
      })
    }
  },
};
</script>
