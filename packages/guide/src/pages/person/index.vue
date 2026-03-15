<template>
  <bm-layout class="person-container">
    <view class="head-box">
      <!-- 个人信息 -->
      <Top></Top>
      <!-- 分类入口 -->
      <layout-showcase-list ref="showcase"></layout-showcase-list>
    </view>
    <view class="bm-button bm-button-linear logout" @tap="handleQuit">
      退出登录
    </view>
    <!-- 底栏 -->
    <view class="footer">
      <custom-tab-bar v-if="isH5" :tabs="tabList" :active-index="activeIndex" @switch="switchTab"></custom-tab-bar>
    </view>
  </bm-layout>
</template>

<script>

import Taro from "@tarojs/taro";
import Top from './components/top/index.vue'
import layoutShowcaseList from "./components/showcase-list/index.vue";
import request from "@/utils/request";
import { login, agreement, resources } from "@/api";
import { getSignature, isEmpty } from "@/utils/common";


import "./index.scss";
import "@/utils/xback";

export default {
  name: "Index",
  components: {
    Top,
    "layout-showcase-list": layoutShowcaseList
  },
  data() {
    return {
      isLogin: false,
      isCps: false,
      signOut: false,
      isRequest: false,
      isRefresh: false,
      isH5: true,
      tabList: [
        {
          className: 'home',
          selectedClassName: 'home-light',
          title: '首页',
        },
        {
          className: 'discover',
          selectedClassName: 'discover-light',
          title: '分类'
        },
        {
          className: 'cart',
          selectedClassName: 'cart-light',
          title: '扫码'
        },
        {
          className: 'user',
          selectedClassName: 'user-light',
          title: '个人中心'
        }
      ],
      activeIndex: 3

    }
  },
  created() {
    this.isH5 = process.env.TARO_ENV === "h5";
  },

  // mounted() {
  //   if (process.env.TARO_ENV === "h5") {
  //     Taro.getStorageSync("userInfo") && getSignature();
  //   }
  // },

  onShow(res) {
    this.$refs.showcase.getData()
  },
  methods: {
    switchTab(index) {
      this.activeIndex = index
    },
    onCancelOut() {
      this.signOut = false;
    },
    onOkOut() {
      this.signOut = false;
      Taro.navigateBack({ delta: 3 });
    },
    handleQuit() {
      Taro.showModal({
        title: "提示",
        content: "确认退出登录？",
        success: (res) => {
          if (res.confirm) {
            Taro.setStorageSync("userInfo", {});
            Taro.setStorageSync("userJwt", "");
            Taro.reLaunch({
              url: "/views/login/index",
            });
          }
        },
      });
    },
  }
}
</script>
