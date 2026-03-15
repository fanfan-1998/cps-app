<!--
 * @Author: Tang Hao
 * @Date: 2023-12-04 15:32:58
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 17:28:22
 * @Description: 
-->
<template>
  <MallRecordsListPage customerType="consumer"></MallRecordsListPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallRecordsListPage } from 'mall-ui'

export default {
  name: "records",
  components: {
    MallRecordsListPage
  },
};
</script>
