<template>
  <view>
    <bm-layout
      title=""
      :header="false"
      :is-bg-color="false"
      :visible="false"
      :page-height="true"
      class-name="bm-layout-theme-branch"
      :safe-area="false"
    >
      <!-- 2023-6-1 隐藏功能 -->
      <!-- 顶部搜索框 -->
      <!-- <view class="top">
        <view class="search-input">
          <AtInput
            name="search"
            type="text"
            :placeholder="`搜索你想要的商品`"
          ></AtInput>
        </view>
      </view> -->
      <!-- 轮播图/固定图 -->
      <view class="pic">
        <!-- <view class="activity-button">
          立即进入
        </view> -->
      </view>
      <!-- 2023-6-1 隐藏功能 -->
      <!-- <view class="content">
        <layout-showcase-list></layout-showcase-list>
      </view> -->
    </bm-layout>
    <!-- 底栏 -->
    <!-- <view class="footer">
      <custom-tab-bar v-if="isH5"></custom-tab-bar>
    </view> -->
    <bm-popup
      :visible="showAuth"
      :onClose="() => (showAuth = false)"
      height="200px"
      :showClose="false"
    >
      <view class="auth-content">
        <view class="welcome-text">
          <view class="title">企业名称</view>
          <view class="info">
            欢迎好朋友~ <br />
            来跟我们一起快乐玩耍叭
          </view>
        </view>

        <view class="auth-text">
          <view
            :class="checked ? 'tick-checked tick' : 'tick-default tick'"
            @tap="checked = !checked"
          />
          <span class="text1"> 已阅读并同意 </span>
          <span class="text2" @tap="goPage"> 《用户隐私协议》 </span>
        </view>
        <Button
          class="auth-button"
          open-type="getUserInfo"
          @click="tobegin"
          type="primary"
          lang="zh_CN"
        >
          微信一键登录
        </Button>
      </view>
    </bm-popup>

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
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
// import layoutTop from "./components/top/index.vue";
// import layoutDataPart from "./components/data-part/index.vue";
// import layoutShowcaseList from "./components/showcase-list/index.vue";
// import CustomTabBar from "./components/CustomTabBar/index.vue";
import request from "@/utils/request";
import { login, agreement, resources } from "@/api";
import {
  getSignature,
  isEmpty,
  getUrlPrames,
  getLocation,
  startScan,
  getPrivacySetting
} from "@/utils/common";
// import { AtInput, AtTabBar } from "taro-ui-vue";
import "./index.scss";
import "@/utils/xback";
import { mapState } from "vuex";

export default {
  name: "Index",
  components: {
    // "layout-top": layoutTop,
    // "layout-data-part": layoutDataPart,
    // "layout-showcase-list": layoutShowcaseList,
    // "at-tabbar": AtTabBar,
    // AtInput,
    // CustomTabBar,
  },
  data() {
    return {
      isLogin: false,
      isCps: false,
      signOut: false,
      isRequest: false,
      isRefresh: false,
      isH5: true,
      showAuth: false,
      openId: "",
      activityVisible: false,

      checked: false,
      needAuthorization: false,
      resolvePrivacyAuthorization: {}
    };
  },
  created() {
    this.isH5 = process.env.TARO_ENV === "h5";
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
  computed: mapState({
    startLogin: (state) => state.app.startLogin,
  }),
  watch: {
    startLogin: {
      immediate: true,
      handler(_newV, _oldV) {
        if (_newV) {
          this.appLoginFun();
        }
      },
    },
  },
  destroyed() {
    // XBack.removeListen(this.onBack)
  },
  mounted() {
    const _this = this;
    // 基础库2.33.0 之后需要自行显示 隐私协议，并让用户触发 同意隐私协议 才能拿到各种授权信息
    // 包括 getLocation 
    this.handleNewAuth()

    // 不知道官方的方法有什么用
    wx.onNeedPrivacyAuthorization((resolve) => {
      console.log("on needPrivacyAuthorization");
      // 此处缓存 resolve 函数
      _this.resolvePrivacyAuthorization = resolve;
    });
  },
  onLoad(res) {
    // 扫码进入小程序 获取扫码链接 的码信息
    const { q } = res;
    if (q) {
      const params = getUrlPrames({ url: decodeURIComponent(q) });
      const { code } = params;
      if (code) {
        Taro.setStorageSync("scanCode", code);
        this.handleAutoScan();
      }
    }
  },
  onShow(res) {
    // console.log("onShow监听页面显示", res);
  },
  onHide(res) {
    // console.log("onHide监听页面隐藏", res);
  },
  // onPullDownRefresh(res) {
  //   console.log("onPullDownRefresh监听用户下拉动作", res);
  // },
  onReady() {
    // console.log("onReady监听页面初次渲染完成");
    Taro.eventCenter.trigger("onPageReady");
  },
  onPullDownRefresh() {
    const _this = this;
    // console.log(">>>onPullDownRefresh");
    Taro.startPullDownRefresh({
      complete(res) {
        console.log(">>>res", res);
        // _this.setTerminals();
        // Taro.stopPullDownRefresh();
      },
    });
  },
  methods: {
    onBack() {
      wx.closeWindow();
    },
    appLoginFun() {
      if (process.env.TARO_ENV === "h5") {
        Taro.getStorageSync("userInfo") && getSignature();
      }
      // 微信登录
      if (process.env.TARO_ENV === "weapp") {
        this.wxLogin();
      }
    },

    // 微信登录
    async wxLogin() {
      // Taro.showLoading({
      //   title: "登录中",
      //   mask: true,
      // });
      // Taro.authorize({
      //             scope: "scope.userInfo",
      //             success: function () {},
      //           });
      const _this = this;
      const user = Taro.getStorageSync("WXuserInfo");
      const jwt = Taro.getStorageSync("userJwt");
      // if (!Object.keys(user).length || !jwt.length) {
      const checkCode = await this.getCheckCode();
      request
        .form(
          login.LOGIN_API,
          {
            type: 7,
            checkCode: checkCode,
          },
          {},
          "consumer"
        )
        .then((response) => {
          Taro.hideLoading();
          const { jwt, account, identityType } = response;
          Taro.setStorageSync("userJwt", jwt);
          Taro.setStorageSync("userInfo", response);
          Taro.setStorageSync("userType", identityType);
          // Taro.setStorageSync("loginInfo", response);
          this.getUserInfo(account);
          this.$store.dispatch("appLogin", false);
          this.$store.commit('getUserScanInfo')
        })
        .catch((e) => {
          // 未注册
          const { responseCode, errorMsg } = e.data;
          if (e.data.responseCode === "501") {
            Taro.hideToast();
            _this.openId = e.data.errorMsg;
            _this.showAuth = true;
          }
        });
      // }
     
    },
    tobegin(e) {
      if (!this.checked) {
        Taro.hideLoading()
        Taro.showToast({
          title: "请勾选协议",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      // 小程序基础库 版本大于 2.27.1 将无法调起授权窗口，从而无法获取真实的用户信息，
      // 如果要获取真实的个人信息 基础库版本不能高于2.27.1
      // https://developers.weixin.qq.com/community/develop/doc/00022c683e8a80b29bed2142b56c01?page=85#comment-list
      // 基础库大于 2.27.1 则需要用户自行设置个人昵称 & 头像信息；所有的微信获取用户真实信息的接口 （包含 getUserProfile） 将不再提供真实的用户个人信息。
      const _this = this;
      Taro.showLoading({
        title: "登录中",
        mask: true,
      });
      Taro.getUserProfile({
        desc: "完善个人资料", //不写不弹提示框
        success: async function (res) {
          const user = res.userInfo;
          Taro.setStorageSync("WXuserInfo", user);
          request
            .post(login.WX_REGISTER, {
              externalId: _this.openId,
              nickname: user.nickName,
              avatarUrl: user.avatarUrl,
            })
            .then((register) => {
              if (register) {
                _this.showAuth = false;
                _this.wxLogin();
              }
            });
        },
        fail: function (err) {
          Taro.hideLoading();
          console.log("获取失败: ", err);
        },
      });
    },
    getUserInfo(externalId) {
      request
        .get(login.GET_USER_INFO + `?externalId=${externalId}`)
        .then((response) => {
          if (response) {
            // Taro.setStorageSync("userInfo", response);
            Taro.setStorageSync("loginInfo", response);
            this.handleAutoScan();
          }
        });
    },
    handleToScan() {
      Taro.reLaunch({
        url: "/pages/scanBlank/scan",
      });
    },
    getCheckCode() {
      return new Promise((resolve) => {
        Taro.login({}).then((response) => {
          const openId = response.code;
          resolve(response.code);
        });
      });
    },
    // 自动扫码 如果未登录，检测到有存储的code
    async handleAutoScan() {
      console.log("on scan");
      const user = Taro.getStorageSync("WXuserInfo");
      const jwt = Taro.getStorageSync("userJwt");
      if (user || jwt) {
        // 自动扫码
        const scanCode = Taro.getStorageSync("scanCode");
        if (scanCode) {
          const location = await getLocation();
          startScan({
            barCode: scanCode,
            location: location,
            enterType: "2",
            scanAction: "consumer_scan_code",
          });
        }
      }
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
      console.log(e)
      this.needAuthorization = false
      // this.resolvePrivacyAuthorization({ buttonId: "agree-btn", event: "agree" });
    },
    // 新版本需要授权
    async handleNewAuth() {
      const res = await getPrivacySetting()
      this.needAuthorization = res.needAuthorization;
    }
  },
};
</script>
