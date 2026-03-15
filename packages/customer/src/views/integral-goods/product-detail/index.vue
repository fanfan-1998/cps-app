<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 17:28:47
 * @Description: 
-->
<template>
  <MallProductDetailPage 
    :productId="productId" 
    customerType="consumer"></MallProductDetailPage>
</template>

<script>
import Taro from "@tarojs/taro";
import { MallProductDetailPage } from "mall-ui";

export default {
  name: "product-detail",
  components: {
    MallProductDetailPage,
  },
  data() {
    return {
      productId: "",
    };
  },
  onLoad(options) {
    const { id } = options;
    this.productId = id;
  },
};
</script>
