<template>
  <div>
    <div class="layout-top">
      <div class="user-box">
        <view class="headImg"></view>
        <div class="user-info">
          <view class="user-info-title">
            <!-- {{ currentTerminal.terminalName }} -->
          </view>
          <view class="user-info-local">
            <span class="icon icon-local"></span>
            <!-- {{ currentTerminal.terminalAddress }} -->
          </view>
        </div>
      </div>
      <view class="personal-btn" @tap="onOutLogin">
        <span class="icon icon-personal"></span>
        个人中心
      </view>
    </div>
    <bm-modal :visible="visible" :on-cancel="() => onModal('one', 0)" :on-ok="() => onModal('one', 1)" :closable="false"
      title="提示" content="确认退出？" />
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
      currentTerminal: this.$store.state.terminalVoItem,
      visible: false,
    }
  },
  watch: {
    isRequest(val) {
      this.getRequest();
    },
  },
  methods: {
    async onModal(type, i, e) {
      if (type === "one") {
        if (i) {
          this.outLogin();
        } else {
          this.visible = false;
        }
      }
    },
    async outLogin() {
      const res = await request.post(login.LOGIN_OUT);
      if (res) {
        this.visible = false;
        this.isCps = false;
        this.$store.commit("outLogin");
        Taro.reLaunch({
          url: "/views/login/index",
        });
      }
    },
    onOutLogin() {
      this.visible = true;
    },
    getRequest() {
      if (this.isRequest) {
        const userInfo = Taro.getStorageSync("userInfo") || {};
        this.terminalList = userInfo.terminalVoList || [];
        // 设置默认当前终端
        this.currentTerminal = this.terminalList.find(v => v.terminalCode === userInfo.customerCode) || {};
        if (Object.keys(this.$store.state.terminalVoItem).length !== 0) {
          this.currentTerminal = this.$store.state.terminalVoItem || {};
        }
        this.$store.commit("setTerminalVoItem", this.currentTerminal);
      }
    }
  }
}
</script>
