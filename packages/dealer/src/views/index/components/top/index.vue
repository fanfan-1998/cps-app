<!--
 * @Author: Tang Hao
 * @Date: 2023-05-22 09:33:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-10 15:01:34
 * @Description:
-->
<template>
  <div>
    <div class="layout-top">
      <view class="switch-button" @click="handleSwitch">
        切换经销商
      </view>

      <div class="user-box">
        <view class="headImg"></view>
        <div class="user-info">
          <view class="user-info-title">
            {{ currentTerminal.participatorName }}
          </view>
          <view class="user-info-local">
            <!-- <span class="icon icon-local"></span> -->
            <!-- {{ currentTerminal.registeredAddress }} -->
          </view>
        </div>
      </div>
      <view class="personal-btn"  @tap="handleQuit">
        <span class="icon icon-personal"></span>
        退出登录
      </view>
    </div>

    <at-action-sheet
      ref="actSheet"
      :is-opened="isOpened"
      title="选择切换经销商"
      cancelText="取消"
      :onClose="handleSwitch"
    >
      <at-action-sheet-item
        v-for="terminal in terminalList"
        :key="terminal.customerCode"
        :on-click="() => handleSwitchTerminal(terminal)"
      >
        {{ terminal.customerName }}
      </at-action-sheet-item>
    </at-action-sheet>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login, home } from "@/api";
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
  mounted() {
    this.currentTerminal = Taro.getStorageSync('userInfo')
    this.terminalList = Taro.getStorageSync("dealerList") || [];
    console.log(this.terminalList, 'this.terminalList')
  },
  data() {
    return {
      currentTerminal: {},
      visible: false,
      terminalList: [],
      isOpened: false,
       // 防止连续请求
      hasRequest: false,
    }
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
    handleSwitchTerminal(item) {
      this.$refs.actSheet.close();
      if (this.hasRequest) {
        return;
      }
      this.hasRequest = true;
      request
        .patch(home.SWITCHTERMINAL + "?dealerCode=" + item.customerCode, {
          dealerCode: item.customerCode,
        })
        .then((response) => {
          this.hasRequest = false;
          const user = Taro.getStorageSync("userInfo");
          const switchTerminal = this.terminalList.find(
            (e) => e.customerCode == item.customerCode
          );
          if (switchTerminal) {
            const newInfo = {
              ...user,
              participatorCode: switchTerminal.customerCode,
              participatorName: switchTerminal.customerName,
            };
            Taro.setStorageSync("userInfo", newInfo);
            this.currentTerminal.participatorName = switchTerminal.customerName
            Taro.showToast({
              title: "终端切换成功",
              icon: "none",
              duration: 2000,
            });
            this.$emit('refresh')
            return
            const timer = setTimeout(() => {
              Taro.reLaunch({
                url: "/views/index/index",
              });
              clearTimeout(timer);
            }, 2000);
          }
        })
        .catch((e) => {
          this.hasRequest = false;
        });
    },
    handleSwitch() {
      this.isOpened = !this.isOpened;
    },
  }
}
</script>
