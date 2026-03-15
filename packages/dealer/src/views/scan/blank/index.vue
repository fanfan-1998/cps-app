<!--
 * @Author: Tang Hao
 * @Date: 2024-02-28 11:46:29
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-11 16:58:54
 * @Description: 
-->
<template>
  <bm-layout title="扫码入库" header> </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import { mapState } from "vuex";
import { getUrlPrames, getScanLocation, startScan } from "@/utils/common";
import "./index.scss";
export default {
  name: "Index",
  components: {},
  data() {
    return {
      // 码信息
      barCode: "",
      selfLocation: {},
    };
  },
  // computed: mapState({
  //   continueUnpacking: (state) => state.app.continueUnpacking,
  // }),
  onShow() {
    // // 扫码有红包 - 继续扫码
    // if (this.continueUnpacking) {
    //   this.goScancode();
    //   this.$store.commit("continueUnpacking", false);
    // }
  },
  created() {},
  mounted() {
    this.handleGetLocation();
  },

  methods: {
    // 获取位置信息
    async handleGetLocation() {
      this.selfLocation = await getScanLocation();
      // 自动扫码
      this.goScancode();
    },
    // 扫码
    goScancode() {
      const _this = this;
      Taro.scanCode({
        success: async (e) => {
          const { errMsg, result } = e;
          // 扫码失败
          if (errMsg === "scanCode:fail") {
            Taro.showToast({
              title: "扫码失败，请重新扫码！",
              icon: "none",
              duration: 3000,
            });
            Taro.navigateBack();
            return;
          }
          let barCode = result;
          // 如果是带链接的码儿 解析一下参数
          if (barCode.includes("https://crm3-cps-terminal.biz-united.com.cn")) {
            const params = getUrlPrames({ url: e.result });
            const { code } = params;
            barCode = code;
          }
          this.barCode = barCode;

          if (barCode) {
            try {
              const res = await startScan({
                barCode: barCode,
                location: _this.selfLocation,
                scanAction: "dealer_in_store",
              });
              if (res) {
                // 获取recordCode
                let recordValue = res.recordCode;
                Taro.hideLoading();
                Taro.showToast({
                  title: "扫码成功",
                  icon: "none",
                  duration: 3000,
                });
                Taro.redirectTo({
                  url: `/views/scan/scan-information/index?recordCode=${recordValue}`,
                });
              }
            } catch (e) {
              const t = setTimeout(() => {
                Taro.navigateBack();
                clearTimeout(t)
              }, 3000)
            }
          }
        },
        fail: () => {
          Taro.navigateBack();
        },
      });
    },
  },
};
</script>
