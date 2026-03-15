<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-17 14:37:00
 * @Description: 空白页
-->
<template>
  <view></view>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import { getUrlPrames, isEmpty } from "@/utils/common";

export default {
  name: "Blank",
  data() {
    return {
      objData: {},
    };
  },
  created() {
    let obj = getUrlPrames();
    this.objData = obj;
    obj = {
      cxfyzzpcxaqcwmai: null,
      exzvsxwhvcvcctyk: null,
      oictwizfeumvvukh: null, // openId
      pazjofxkyvyoosot: null,
      penijmgsbybkfjvr: null,
      pthxivgijazekrss: null,
      twpbmjhfxodboggf: null, // 手机号
      ujlrwebjruzddjnu: null,
      vfymoeapvkxygsef: null,
      vfymxygsefoeapvk: null,
      whspxyaumrkpgppm: null,
      wntyjilgzehqkbmy: null,
      terminalCode: null, // 终端编码
      customerCode: null, // 客户编码
      ...obj,
    };
    this.$store.commit("setAppType", isEmpty(obj) ? 1 : 2);
    if (
      !isEmpty(obj.twpbmjhfxodboggf) &&
      (!isEmpty(obj.terminalCode) || !isEmpty(obj.customerCode))
    ) {
      this.login(obj);
    } else {
      let url;
      if (!isEmpty(Taro.getStorageSync("userInfo"))) {
        // url = "/pages/index/index";
        if (process.env.TARO_ENV === "weapp") {
          Taro.reLaunch({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/guide/index`);
        }
        return;
      } else {
        url = "/views/login/index";
      }
      Taro.reLaunch({
        url,
      });
    }
  },
  methods: {
    async login(obj) {
      const res = await request.post(login.LOGIN_BLANK, obj);
      if (res && res !== true) {
        this.$store.commit("login", {
          ...res,
          userPhone: this.objData.twpbmjhfxodboggf,
        });
        if (process.env.TARO_ENV === "weapp") {
          Taro.reLaunch({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/guide/index`);
        }
      } else {
        setTimeout(() => {
          Taro.reLaunch({
            url: "/views/login/index",
          });
        }, 3000);
      }
    },
  },
};
</script>
