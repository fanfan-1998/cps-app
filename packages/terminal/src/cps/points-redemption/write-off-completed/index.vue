<script>
import Taro from "@tarojs/taro";
import "./index.scss"
export default {
  data() {
    return {
      status: "",
    }
  },
  onLoad(options) {
    console.log(options, 'options');
    this.status = options.success;
  },
  methods: {
    goPageHome() {
      Taro.reLaunch({url: "/pages/index/index"})
    },

    /**
     * 扫码
     * @param type 业务类型
     */
    goScancode(type) {
      Taro.scanCode({
        success: async (e) => {
          let barCode = e.result;
          Taro.navigateTo({
            url: "/cps/points-redemption/index?barCode=" + barCode,
          });
        },
      });
    },
  }
}
</script>

<template>
  <bm-layout title="核销结果" :header="true" style="height: 100vh">
   <div class="write-off-completed">
     <div class="icon" :class="{ 'success' : status === 'success'}">{{ status === 'success' ? '✓' : 'x'}}</div>
     <div class="info_box">{{ status === 'success' ? '核销成功' : '核销失败'}}</div>
     <div class="button-box">
       <div class="button" @click="goPageHome">返回首页</div>
       <div class="button primary"  @click="goScancode">{{ status === 'success'  ? '继续核销' : '重新核销'}}</div>
     </div>
   </div>
  </bm-layout>
</template>

