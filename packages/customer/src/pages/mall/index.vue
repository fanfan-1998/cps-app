<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-18 11:19:23
 * @Description: 兑换成功
-->
<template>
  <MallListPage customerType="consumer"></MallListPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallListPage } from 'mall-ui'

export default {
  name: "mall",
  components: {
    MallListPage
  },
};
</script>
