<!--
 * @Author: Tang Hao
 * @Date: 2023-12-04 15:32:58
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 09:44:46
 * @Description: 
-->
<template>
  <MallRecordsDetailPage :detailData="detailData"></MallRecordsDetailPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallRecordsDetailPage } from 'mall-ui'

export default {
  name: "records",
  components: {
    MallRecordsDetailPage
  },
  onLoad(options) {
    this.detailData = {
      ...options,
    };
  },
  data() {
    return {
      detailData: {},
    };
  },
};
</script>
