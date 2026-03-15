<!--
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-08 15:29:51
 * @Description: 渠道分利首页（ 经销商/经销 ）,包括扫码数据统计、日常任务、收益管理、订单数据管理、积分兑换专区功能
-->
<template>
  <bm-layout class-name="bm-layout-theme">
    <layout-top :is-request="isRequest" @change="terminalChange" />
    <layout-content :is-request="isRequest" :is-refresh="isRefresh" />
    <div class="logout">
      <at-button :on-click="onOutLogin">退出登录</at-button>
    </div>
    <bm-modal
      :visible="visible"
      :onCancel="() => onModal('one', 0)"
      :onOk="() => onModal('one', 1)"
      :closable="false"
      title="提示"
      content="确认退出登录？"
    />
    <bm-modal
      title="提示"
      :visible="isCps"
      :closable="false"
      :maskClosable="false"
      okText="成为渠道分利经销商"
      :onCancel="(e) => onModal('two', 0, e)"
      :onOk="() => onModal('two', 1)"
      content="经校验，您的经销商信息已录入客户系统，请申请成为分利经销商"
    />
    <bm-modal
      title="提示"
      :height="100"
      :visible="isLogin"
      :closable="false"
      :maskClosable="false"
      :isCancelText="false"
      :onOk="() => onModal('three', 1)"
      content="不存在可用经销商，请退出登陆"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import LayoutTop from "./components/top/index.vue";
import LayoutContent from "./components/content/index.vue";
import request from "@/utils/request";
import { login } from "@/api";
import "./index.scss";
import { getSignature, checkDealer, isEmpty } from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";

export default {
  name: "Index",
  components: {
    "layout-top": LayoutTop,
    "layout-content": LayoutContent,
  },
  data() {
    return {
      visible: false,
      isCps: false,
      isRequest: false,
      isRefresh: false,
      isLogin: false
    };
  },
  computed: mapState({
    userInfo: (state) => state.userInfo,
  }),
  async mounted() {
    if (process.env.TARO_ENV === "h5") {
      Taro.getStorageSync("userInfo") && getSignature();
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
      XBack.listen((res) => {
        wx.closeWindow();
      });
    }
    // 清除当前经销商信息
    this.$store.commit("clearDealerVoItem");
    // 校验经销商信息是否存在cps
    const regRes = await checkDealer();
    if (!regRes) {
      this.isCps = true;
      // this.isLogin = true
    } else {
      const _regRes = regRes.filter(v => v.enableStatus !== '003'); // 赛选出可用经销商
      if (isEmpty(_regRes)) {
        this.isLogin = true;
      } else {
        this.isRequest = true;
        // 设置渠道分利经销商
        Taro.setStorageSync("userInfo", {
          ...this.$store.state.userInfo,
          terminalVoList: _regRes,
        });
      }
    }
  },
  onReady() {
    Taro.eventCenter.trigger("onPageReady");
  },
  methods: {
    terminalChange() {
      this.isRefresh = !this.isRefresh;
    },
    onOutLogin() {
      this.visible = true;
    },
    async outLogin() {
      const res = await request.post(login.LOGIN_OUT);
      if (res) {
        this.$store.commit("outLogin");
        Taro.reLaunch({
          url: "/views/login/index",
        });
      }
    },
    async onModal(type, i, e) {
      if (type === "one") {
        if (i) {
          await this.outLogin();
        } else {
          this.visible = false;
        }
      }
      if (type === "two") {
        if (i) {
          // 请申请成为分利终端
          const res = await request.post(
            `${login.REGISTER_SIGNUP_LOGIN}?phone=${this.$store.state.userInfo?.userPhone}`
          );
          if (res) {
            this.outLogin();
          }
        } else {
          this.isCps = false;
          if (e === "cancel") {
            this.outLogin();
          }
        }
      }
      if (type === "three") {
        this.outLogin();
      }
    },
  },
};
</script>
