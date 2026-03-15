<!--
 * @Author: your name
 * @Date: 2021-09-22 16:21:20
 * @LastEditTime: 2021-12-04 16:58:03
 * @LastEditors: liyang
 * @Description: web-view嵌套页面
 * @FilePath: /cps-h5/packages/terminal/src/views/webview/index.vue
-->
<template>
  <bm-layout class="webview-wrapper">
    <view class="information-filling" v-if="this.title === '信息填写'">
      <text
        >稻花香集团委托第三方进行扫码监督和红包权益兑付，请签订相关服务合同；您的信息仅用于红包权益兑付，请放心填写。</text
      >
    </view>
    <view :class="webClass">
      <web-view class="web-view" :src="url" @message="bindmessage"> </web-view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { isEmpty } from '../../../../approval/src/utils/common';
export default {
  name: "Webview",
  data() {
    return {
      url: "",
      title: "",
    };
  },
  computed: {
    webClass() {
      if (this.title === "信息填写") {
        return "webview-header-per";
      }
      return "webview-header";
    },
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    let _params = '';
    if(!isEmpty(params.params)) {
      _params = `?params=${params.params}`
    }
    // window.history.pushState({page: 'terminal'}, "终端", `?page=${params.nav}`);
    // this.url = `http://192.168.0.123:8080/mall/blank${_params}`
    this.url = `${params.url}${_params}`; // 从跳转页面中传过来的url在options中可以拿到
    this.title = params.nav || "积分商城";
    Taro.setNavigationBarTitle({
      title: this.title,
    });
  },
  methods: {
    bindmessage(e) {
      console.log("bindmessage", e);
      //   Taro.setStorageSync(
      //     "userInfo",
      //     e.detail.data.find((v) => v.userName)
      //   );
    },
  },
};
</script>
