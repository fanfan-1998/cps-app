<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 16:07:46
 * @Description: 
-->

<template>
  <MallShoppingCarPage customerType='consumer'></MallShoppingCarPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallShoppingCarPage } from 'mall-ui'

export default {
  name: "shopping-car",
  components: {
    MallShoppingCarPage
  },
};
</script>
