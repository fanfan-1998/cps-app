<template>
  <view class="custom-tab-bar">
    <view v-for="(tab, index) in tabList" :key="index" class="custom-tab-item" @tap="switchTab(tab, index)">

      <view :class="activeIndex === index ? tab.selectedClassName : tab.className"></view>

      <text>{{ tab.title }}</text>
    </view>
  </view>
</template>

<script>
import "./index.scss"

export default {
  name: 'CustomTabBar',
  props: {
  },
  data() {
    return {
      tabList: [
        {
          className: 'home',
          selectedClassName: 'home-light',
          title: '首页',
          path: "/customer/index",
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
          title: '个人中心',
          path: "/customer/person",
        }
      ],
      activeIndex: 0
    }
  },
  methods: {
    switchTab(tab, index) {
      // this.$emit('switch', index)
      if (process.env.TARO_ENV === "weapp") {
        Taro.navigateTo({
          url: tab.path,
        });
      } else {
        window.location.href = `${window.location.origin}${tab.path}`;
      }
    }
  }
}
</script>

<style scoped></style>
