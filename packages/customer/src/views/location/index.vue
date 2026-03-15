<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-21 10:11:55
 * @Description: 定位地址
-->

<template>
  <bm-location
    url="/views/address/index"
    :on-change="onChange"
  />
</template>
<script lang="ts">

export default {
  name: "Location",
  methods: {
    onChange(e) {
      this.$store.commit("setLocation", e);
    }
  },
};
</script>
