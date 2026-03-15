<!--
 * @Author: Tang Hao
 * @Date: 2023-05-22 09:33:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-21 15:22:14
 * @Description: 
-->
<template>
  <view class="box" >
    <view class="info" @tap="handleSetUserInfo">
      <view class="content">
        <view class="user-pic">
          <img :src="portraitUrl" />
        </view>
        <view class="user-info">{{ userName }}</view>
      </view>
      <img class="right-icon" src="../../../../assets/images/right.png" alt="">
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss";
export default {
  name: "LayoutTop",
  components: {},
  props: {},
  data() {
    return {
      portraitUrl:
        "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0", //头像
      userName: "测试用户", //用户名
    };
  },
  mounted() {
    const user = Taro.getStorageSync("loginInfo");
    if (user && Object.keys(user).length) {
      this.portraitUrl =
        user.avatarUrl ||
        "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0";
      this.userName = user.nickname;
    }
  },
  methods: {
    handleSetUserInfo() {
      Taro.navigateTo({
        url: "/pages/person/userInfoSetting/index",
      });
    },
  },
};
</script>
