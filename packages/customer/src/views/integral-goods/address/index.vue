<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 16:35:27
 * @Description: 兑换成功
-->
<template>
  <MallAddressPage customerType='consumer'></MallAddressPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallAddressPage } from 'mall-ui'

export default {
  name: "product-success",
  components: {
    MallAddressPage
  },
};
</script>
