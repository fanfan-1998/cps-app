<!--
 * @Author: Tang Hao
 * @Date: 2023-05-22 09:33:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:51:55
 * @Description: 
-->
<template>
  <view class="box">
    <view class="user-pic">
      <img :src="portraitUrl">
    </view>
    <view class="user-info">{{ userName }}</view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss"
export default {
  name: "LayoutTop",
  components: {},
  props: {
  },
  data() {
    return {
      portraitUrl: process.env.IMAGES_BASE_URL + '/userAvater@2x.png',//头像
      userName: "测试用户",//用户名
    }
  },
  mounted() {
    const user = Taro.getStorageSync("userInfo") ? Taro.getStorageSync("userInfo") : {};
    if (user && Object.keys(user).length) {
      this.userName = user.participatorName
    }
  },
  methods: {
   
  }
}
</script>
