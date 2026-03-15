<template>
  <bm-layout title="首页" :header="false" :is-bg-color="false" :visible="false" :page-height="true"
    class-name="bm-layout-theme">
    <view class="header" :style="style"></view>
    <layout-top :is-request="t" @refresh="handleAppRefresh"></layout-top>
    <layout-data-part :is-request="true" :is-refresh="isRefresh"></layout-data-part>
    <layout-showcase-list ref="showcase"></layout-showcase-list>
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

    <bm-popup
      :visible="needAuthorization"
      height="190px"
      :showClose="false"
    >
      <view class="auth-content">
        <view class="welcome-text">
          <view class="title">亲爱的用户，为了更好的保护你的隐私，
            也为了您在使用小程序时有更好的体验，请阅读以下协议，
            并同意我们获取您的相关信息。
          </view>
        </view>
        <view class="auth-text">
          <span class="text1"> 同意隐私协议 </span>
          <span class="text2" @tap="goPage"> 《用户隐私协议》 </span>
        </view>
        <button
          id="agree-btn"
          class="auth-button"
          open-type="agreePrivacyAuthorization"
          @tap="handleAgree"
          bind:agreeprivacyauthorization="handleAgree"
          @agreeprivacyauthorization="handleAgree"
          type="primary"
          lang="zh_CN"
        >
          同意并继续
        </button>
      </view>
    </bm-popup>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import layoutTop from "./components/top/index.vue";
import layoutDataPart from "./components/data-part/index.vue";
import layoutShowcaseList from "./components/showcase-list/index.vue";
import request from "@/utils/request";
import { login, agreement } from "@/api";
import { getSignature, checkDealer, isEmpty, getWxCode, getPrivacySetting } from "@/utils/common";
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
      visible: false,
      style: {},

      needAuthorization: false,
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
    // this.setTerminals();
  },
  destroyed() {
    // XBack.removeListen(this.onBack)
  },
  onLoad(res) {
    // console.log("onLoad监听页面加载", res);
  },
  onShow(res) {
    // console.log("onShow监听页面显示");
    this.getAgreement();
    // 获取 / 更新首页统计数据
    this.$store.commit('setIndexSummaryData')
    // this.$refs.showcase.getPageData()
  },
  onHide(res) {
    // console.log("onHide监听页面隐藏", res);
  },
  onPullDownRefresh(res) {
    // console.log("onPullDownRefresh监听用户下拉动作", res);
  },
  onReady() {
    // console.log("onReady监听页面初次渲染完成");
    Taro.eventCenter.trigger("onPageReady");
  },
  onPullDownRefresh() {
    const _this = this;
    // console.log('>>>onPullDownRefresh');
    Taro.startPullDownRefresh({
      complete(res) {
        console.log('>>>res', res);
        // _this.setTerminals();
        // Taro.stopPullDownRefresh();
      }
    });
  },
  async mounted() {
    this.handleNewAuth()
    Taro.getSystemInfo({
      success: (res) => {
        const { statusBarHeight } = res;
        this.style = { height: statusBarHeight + "px" };
      },
    });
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
    Taro.setStorageSync("isDepotOut", false);
    // 清除当前经销商信息
    this.$store.commit("clearDealerVoItem");
    // 校验经销商信息是否存在cps
    const regRes = await checkDealer();
    if (!regRes) {
      this.isCps = true;
      // this.isLogin = true
    } else {
      // const _regRes = regRes.filter(v => v.enableStatus !== '003'); // 赛选出可用经销商
      const _regRes = regRes;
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
  methods: {
    onBack() {
      wx.closeWindow();
    },
    async onModal(type, i, e) {
      console.log(type, i, e);
      if (type === "one") {
        if (i) {
          // this.outLogin();
          // Taro.setStorageSync('userInfo', {})
          Taro.setStorageSync('userJwt', "")
          Taro.reLaunch({
              url: "/views/login/index",
            });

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
          url: "/views/login/index",
        });
      }
    },
    onCancelOut() {
      this.signOut = false;
    },
    onOkOut() {
      this.signOut = false;
      Taro.navigateBack({ delta: 3 });
    },
    // 切换后刷新数据
    handleAppRefresh() {
      Taro.showLoading({
        title: "更新经销商信息...",
        mask: true,
      });
      getWxCode()
        .then((code) => {
          if (code) {
            return request.form(
              login.LOGIN_PHONE,
              {
                checkCode: code,
                type: 7,
              },
              {},
              "c"
            );
          }
        })
        .then(async (data) => {
          if (data) {
            const { jwt: loginUserToken, identityType } = data;
            Taro.setStorageSync("userJwt", loginUserToken);
            Taro.setStorageSync("userType", identityType);
            
            this.$store.commit("login", { ...data});
            // 通知子组件 更新数据
            this.$store.commit('setIndexSummaryData')
            // 获取 经销商列表
            const dealerList = await request.get(login.GET_DEALER_LIST, {
              userName: data.account,
              shareBenefits: true
            });
            if (dealerList) {
              Taro.setStorageSync(
                "dealerList",
                dealerList.customerInfoList || []
              );
            }
            // 积分商城业务
            this.$store.commit('getCarList')
            this.$store.commit('requestUserAddressList')
          }
          
          this.getAgreement()
          // this.$refs.dataPart.getSummaryData();
        })
        .finally(() => {
          Taro.hideLoading();
        });
    },
      // 跳转页面
    goPage() {
      let url = "/views/useragreement/index";
      Taro.navigateTo({
        url,
      });
    },
    //同意按钮逻辑
    handleAgree(e) {
      this.needAuthorization = false
      // this.resolvePrivacyAuthorization({ buttonId: "agree-btn", event: "agree" });
    },
    // 新版本需要授权
    async handleNewAuth() {
      const res = await getPrivacySetting()
      console.log(res, 'getPrivacySetting')
      this.needAuthorization = res.needAuthorization;
    },
    async getAgreement() {
      const res = await request.get(agreement.AGGREEMENT_AWAIT);
      this.$store.commit("setAgreements", {
        badgeNum: res && res !== true ? res.total : 10,
      });
    },
  }
}
</script>
