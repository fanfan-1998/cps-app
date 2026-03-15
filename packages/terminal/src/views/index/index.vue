<template>
  <bm-layout title="首页" :header="false" :is-bg-color="false" :visible="false" :page-height="true"
    class-name="bm-layout-theme">
    <layout-top :is-request="isRequest"></layout-top>
    <layout-data-part :is-request="isRequest" :is-refresh="isRefresh"></layout-data-part>
    <layout-showcase-list></layout-showcase-list>
    <!-- <bm-modal
      title="提示"
      :visible="isCps"
      :closable="false"
      :maskClosable="false"
      okText="成为渠道分利终端"
      :onCancel="(e) => onModal('two', 0, e)"
      :onOk="() => onModal('two', 1)"
      content="经校验，您的终端信息已录入客户系统，请申请成为分利终端"
    /> -->
    <bm-modal title="提示" :height="100" :visible="isLogin" :closable="false" :is-cancel-text="false" :mask-closable="false"
      :on-ok="() => onModal('three', 1)" content="不存在可用终端，请退出登陆" />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import layoutTop from "./components/top/index.vue";
import layoutDataPart from "./components/data-part/index.vue";
import layoutShowcaseList from "./components/showcase-list/index.vue";
import request from "@/utils/request";
import { login, agreement, resources } from "@/api";
import { getSignature, checkTerminal, isEmpty } from "@/utils/common";
import { appCloseWindow } from "@/utils/app-native";
import "./index.scss";
import "@/utils/xback";

export default {
  name: "Index",
  components: {
    "layout-top": layoutTop,
    "layout-data-part": layoutDataPart,
    "layout-showcase-list": layoutShowcaseList
  },
  data() {
    return {
      isLogin: false,
      isCps: false,
      signOut: false,
      isRequest: false,
      isRefresh: false,
    }
  },
  created() {
    if (process.env.TARO_ENV === "h5") {
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
      // XBack.listen(this.onBack);
    }
    this.setTerminals();
  },
  destroyed() {
    // XBack.removeListen(this.onBack)
  },
  mounted() {
    if (process.env.TARO_ENV === "h5") {
      Taro.getStorageSync("userInfo") && getSignature();
    }
  },
  onLoad(res) {
    console.log("onLoad监听页面加载", res);
  },
  onShow(res) {
    console.log("onShow监听页面显示", res);
    this.getAgreement();
  },
  onHide(res) {
    console.log("onHide监听页面隐藏", res);
  },
  onPullDownRefresh(res) {
    console.log("onPullDownRefresh监听用户下拉动作", res);
  },
  onReady() {
    console.log("onReady监听页面初次渲染完成");
    Taro.eventCenter.trigger("onPageReady");
  },
  onPullDownRefresh() {
    const _this = this;
    console.log('>>>onPullDownRefresh');
    Taro.startPullDownRefresh({
      complete(res) {
        console.log('>>>res', res);
        // _this.setTerminals();
        // Taro.stopPullDownRefresh();
      }
    });
  },
  methods: {
    onBack() {
      appCloseWindow();
    },
    async setTerminals() {
      this.$store.dispatch("dict/getDicts");
      // 清除当前终端信息
      // this.$store.commit("clearTerminalVoItem");
      // 校验终端信息是否存在cps
      const regRes = await checkTerminal();
      if (!regRes) {
        this.isCps = true;
      } else {
        const _regRes = regRes.filter(v => v.enableStatus !== '003'); // 赛选出可用终端
        if (isEmpty(_regRes)) {
          this.isLogin = true;
        } else {
          this.isRequest = true;
          // 设置渠道分利终端
          Taro.setStorageSync("userInfo", {
            ...this.$store.state.userInfo,
            terminalVoList: _regRes,
          });
        }
      }
    },
    async onModal(type, i, e) {
      if (type === "one") {
        if (i) {
          this.outLogin();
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
            Taro.showModal({
              title: "提醒",
              content: "你已成功提交申请，请等待审核通过。即将返回登陆页面",
              showCancel: false,
              confirmText: "返回登陆页",
              success: (res) => {
                if (res.confirm) {
                  this.outLogin;
                }
              }
            });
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
    async outLogin() {
      const res = await request.post(login.LOGIN_OUT);
      if (res) {
        this.visible = false;
        this.isCps = false;
        this.$store.commit("outLogin");
        Taro.reLaunch({
          url: "/pages/login/index",
        });
      }
    },
    async getAgreement() {
      const res = await request.get(agreement.AGGREEMENT_AWAIT);
      const waitResourcesNum = await request.get(resources.RESOURCES_LIST, { queryFlag: "H5", signTaskStatus: 0, enableStatus: "009" }); //待签收资源
      this.$store.commit('setAgreements', {
        resourNum: waitResourcesNum && waitResourcesNum !== true ? waitResourcesNum.total : 0,
        badgeNum: res && res !== true ? res.total : 0
      });
    },
    onCancelOut() {
      this.signOut = false;
    },
    onOkOut() {
      this.signOut = false;
      Taro.navigateBack({ delta: 3 });
    },
  }
}
</script>
