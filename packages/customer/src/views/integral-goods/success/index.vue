<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 14:26:13
 * @Description: 兑换成功
-->
<template>
  <MallSuccessPage customerType="customer"></MallSuccessPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallSuccessPage } from 'mall-ui'

export default {
  name: "product-success",
  components: {
    MallSuccessPage
  },
};
</script>
