<!--
 * @Author: Tang Hao
 * @Date: 2023-05-22 09:33:47
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-13 17:11:39
 * @Description: 
-->
<template>
  <div>
    <div class="layout-top">
      <div class="user-box">
        <view class="headImg"></view>
        <div class="user-info">
          <view class="user-info-title">
            {{ currentTerminal.participatorName }}
          </view>
          <!-- <view class="user-info-local"> -->
            <!-- <span class="icon icon-local"></span>
            {{ currentTerminal.registeredAddress }} -->
          <!-- </view> -->
        </div>
      </div>
      <view class="personal-btn"  @tap="handleQuit">
        <span class="icon icon-personal"></span>
        退出登录
      </view>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import "./index.scss"
export default {
  name: "LayoutTop",
  components: {},
  props: {
    isRequest: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      currentTerminal: {},
      visible: false,
      terminalList: [],
    }
  },
  mounted() {
    this.currentTerminal = Taro.getStorageSync('userInfo').data
  },
  watch: {
    isRequest(val) {
      this.getRequest();
    },
  },
  methods: {
    getRequest() {
      if (this.isRequest) {
        const userInfo = Taro.getStorageSync("userInfo") || {};
        this.terminalList = userInfo.terminalVoList || [];
        // 设置默认当前终端
        // this.currentTerminal = this.terminalList.find(v => v.customerCode === userInfo.customerCode) || {};
        this.currentTerminal = this.terminalList;
        if (Object.keys(this.$store.state.dealerVoItem).length !== 0) {
          this.currentTerminal = this.$store.state.dealerVoItem || {};
        }
        this.$store.commit("setTerminalVoItem", this.currentTerminal);
      }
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