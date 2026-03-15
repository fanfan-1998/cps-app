<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 09:30:34
 * @Description: 兑换确认
-->
<template>
  <MallProductConfirmPage
    :cashType="cashType"
    customerType="consumer"
  ></MallProductConfirmPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallProductConfirmPage } from "mall-ui";

export default {
  name: "product-confirm",
  components: {
    MallProductConfirmPage,
  },
  data() {
    return {
      // // 结算类型 car：购物车，immediately：立即兑换
      cashType: "car",
    };
  },
  onLoad(options) {
    const { type } = options;
    if (type) {
      this.cashType = type;
    }
    this.$store.commit("getUserDefaultAddress");
  },
};
</script>
