<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-05 16:48:55
 * @Description: 扫码记录
-->

<template>
  <bm-layout class="channel-wrapper" title="选择渠道" :header="true">
    <view
      class="channel"
      v-for="(item, index) in data"
      :key="index"
      @tap="() => goPage(item)"
    >
      <view class="left">
        <img v-if="item.img" class="img" :src="item.img" />
        <span>{{ item.title }}</span>
      </view>
      <view class="right"><bm-icon type="bm-right-line" /></view>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  name: "Channel",
  components: {},
  data() {
    return {
      data: [
        // 2023-06-05 屏蔽代码
        // { title: "连锁" },
        // { title: "商超(KA)" },
        // { title: "流通渠道" },
        // { title: "现代渠道" },
        // { title: "电商渠道" },
        // { title: "其他" },
        { title: "指定终端出库", path: "/views/terminal-scanout/index" },
      ],
    };
  },
  created() {},
  mounted() {},
  methods: {
    goPage(item) {
      // 添加一个状态
      Taro.setStorageSync("isDepotOut", true);
      if (item.path) {
        Taro.navigateTo({ url: item.path });
      } else {
        window.location.href = `${window.location.origin}/dealer/scan`;
        // Taro.navigateTo({ url: "/views/scan/index" });
      }
    },
  },
};
</script>
