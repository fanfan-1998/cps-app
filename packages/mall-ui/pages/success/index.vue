<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 16:32:22
 * @Description: 兑换成功
-->
<template>
  <bm-layout title="兑换成功" :header="true" :onBack="handleBack">
    <view class="mall-cash-success-page">
      <view 
        :class="customerType == 'customer' ? 
          'success-image-red' : 
          'success-image'"></view>
      <view class="tips-1">恭喜您兑换成功</view>
      <view class="tips-2">兑换商品预计10-15天内发货，请注意查收</view>
      <view 
        @tap="handleBack" 
        :class="customerType == 'customer' ? 
            'bm-button bm-button-linear bm-button-linear-red' : 
            'bm-button bm-button-linear'" 
        >返回首页</view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";

export default {
  name: "product-success",
  components: {},
  data() {
    return {};
  },
  props: {
    customerType: {
      type: String,
      default: "terminal",
    },
  },
  methods: {
    // 兑换
    handleBack() {
      this.$store.commit("getCarList");
      this.$store.commit("setCashImmediatelyGoods", []);
      const url =
        this.customerType == "terminal"
          ? "/pages/index/index"
          : this.customerType == "dealer"
          ? "/views/index/index"
          : this.customerType == "customer"
          ? "/pages/index/index"
          : "";

      if (this.customerType == "customer") {
        Taro.switchTab({
          url,
        });
      } else {
        Taro.redirectTo({
          url,
        });
      }
    },
  },
};
</script>
