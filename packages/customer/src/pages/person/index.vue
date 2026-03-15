<!--
 * @Author: Tang Hao
 * @Date: 2023-11-23 17:30:28
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 11:21:25
 * @Description: 
-->
<template>
  <view>
    <view class="head-box">
      <!-- 个人信息 -->
      <Top></Top>
      <!-- 分类入口 -->
      <layout-showcase-list ref="showcase"></layout-showcase-list>
      <!-- 收藏 地址 抽奖 -->
      <Suboption></Suboption>
    </view>

    <!-- 底栏 -->
    <!-- <view class="footer">
      <custom-tab-bar v-if="isH5" :tabs="tabList" :active-index="activeIndex" @switch="switchTab"></custom-tab-bar>
    </view> -->
  </view>
</template>

<script>

import Taro from "@tarojs/taro";
// import CustomTabBar from './components/CustomTabBar/index.vue'
import Top from './components/top/index.vue'
import layoutShowcaseList from "./components/showcase-list/index.vue";
import Suboption from './components/suboption/index.vue'
import request from "@/utils/request";
import { login, agreement, resources } from "@/api";
import { getSignature, isEmpty } from "@/utils/common";


import "./index.scss";
import "@/utils/xback";

export default {
  name: "Index",
  components: {
    Top,
    // CustomTabBar,
    Suboption,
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
  onShow(res) {
    this.$store.commit('getUserScanInfo')
  },

  methods: {
    switchTab(index) {
      this.activeIndex = index
    },
  }
}
</script>
