<!--
 * @Author: Tang Hao
 * @Date: 2024-02-28 11:46:29
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-12 09:24:05
 * @Description:
-->
<template>
  <bm-layout title="商品入库" header class-name="scan-home">
    <view class="menu-list">
      <view
        class="menu-item"
        @tap="handleClick(item)"
        v-for="(item, index) in menuList"
        :key="index"
      >
        <view class="menu-left">
          <img class="menu-icon" :src="item.icon" />
          <view>{{ item.title }}</view>
        </view>
        <img class="menu-right" :src="imageBaseUrl + '/arrow-right-icon.png'" />
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  name: "Index",
  components: {},
  data() {
    return {
      imageBaseUrl: process.env.IMAGES_BASE_URL,
      menuList: [
        {
          title: "商品入库",
          icon: process.env.IMAGES_BASE_URL + "/scan-code-1.png",
          path: "/views/scan-new/blank/index",
        },
        {
          title: "连续扫码",
          icon: process.env.IMAGES_BASE_URL + "/scan-code-3.png",
          path: "/views/scan-new/multiple/index",
        },
      ],
    };
  },
  created() {},
  mounted() {},
  computed: {
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  },
  methods: {
    handleClick({ path }) {
      if (path) {
        // 连续扫码只能在微信小程序 才能使用
        if (path === "/views/scan-new/multiple/index" && !this.isWeapp) {
          Taro.showToast({
            title: "连续扫码只能在微信小程序内使用",
            icon: "none",
          });
          return;
        }
        Taro.navigateTo({ url: path });
      }
    },
  },
};
</script>
