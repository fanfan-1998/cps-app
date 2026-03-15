<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-04 09:48:10
 * @Description: 空白页
-->
<template>
  <view></view>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import { getUrlPrames, isEmpty, getWxCode } from "@/utils/common";

export default {
  name: "Blank",
  data() {
    return {
      // objData: {},
    };
  },
  created() {
    // let obj = getUrlPrames();
    // this.objData = obj;
    // obj = {
    //   cxfyzzpcxaqcwmai: null,
    //   exzvsxwhvcvcctyk: null,
    //   oictwizfeumvvukh: null, // openId
    //   pazjofxkyvyoosot: null,
    //   penijmgsbybkfjvr: null,
    //   pthxivgijazekrss: null,
    //   twpbmjhfxodboggf: null, // 手机号
    //   ujlrwebjruzddjnu: null,
    //   vfymoeapvkxygsef: null,
    //   vfymxygsefoeapvk: null,
    //   whspxyaumrkpgppm: null,
    //   wntyjilgzehqkbmy: null,
    //   terminalCode: null, // 终端编码
    //   customerCode: null, // 客户编码
    //   ...obj,
    // };
    // this.$store.commit("setAppType", isEmpty(obj) ? 1 : 2);
    // if (
    //   !isEmpty(obj.twpbmjhfxodboggf) &&
    //   (!isEmpty(obj.terminalCode) || !isEmpty(obj.customerCode))
    // ) {
    //   this.login(obj);
    // } else {
    //   let url;
    //   if (!isEmpty(Taro.getStorageSync("userInfo"))) {
    //     // url = "/pages/index/index";
    //     if (process.env.TARO_ENV === "weapp") {
    //       Taro.reLaunch({
    //         url: "/views/index/index",
    //       });
    //     } else {
    //       window.location.replace(`${window.location.origin}/dealer/index`);
    //     }
    //     return;
    //   } else {
    //     url = "/views/login/index";
    //   }
    //   Taro.reLaunch({
    //     url,
    //   });
    // }
    this.login();
  },
  methods: {
    // async login(obj) {
    //   const res = await request.post(login.LOGIN_BLANK, obj);
    //   if (res && res !== true) {
    //     this.$store.commit("login", {
    //       ...res,
    //       userPhone: this.objData.twpbmjhfxodboggf,
    //     });
    //     if (process.env.TARO_ENV === "weapp") {
    //       Taro.reLaunch({
    //         url: "/views/index/index",
    //       });
    //     } else {
    //       window.location.replace(`${window.location.origin}/dealer/index`);
    //     }
    //   } else {
    //     setTimeout(() => {
    //       Taro.reLaunch({
    //         url: "/views/login/index",
    //       });
    //     }, 3000);
    //   }
    // },
    /**
     * 自动登录
     */
    login() {
      // Taro.showLoading({
      //   title: "自动登录中...",
      //   mask: true,
      // });
      this.$store.commit("outLogin"); // 清空用户之前的登录状态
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
            Taro.hideLoading();
            this.setUserInfo(data); // 更新用户信息并跳转至首页
          }
        })
        .catch((err) => {
          Taro.hideLoading();
          Taro.showToast({
            title: "自动登录失败!",
            icon: "none",
            duration: 1500,
          });
          setTimeout(() => {
            Taro.reLaunch({
              url: "/views/login/index",
            });
          }, 1500);
        })
        .finally(() => {
          // Taro.hideLoading();
        });
    },
    setUserInfo(res) {
      this.$store.commit("login", { ...res, userPhone: this.phone });
      if (process.env.TARO_ENV === "weapp") {
        Taro.reLaunch({
          url: "/views/index/index",
        });
      } else {
        window.location.replace(`${window.location.origin}/dealer/index`);
      }
    },
  },
};
</script>
