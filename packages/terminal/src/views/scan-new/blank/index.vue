<!--
 * @Author: Tang Hao
 * @Date: 2024-02-28 11:46:29
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-07 10:01:32
 * @Description:
-->
<template>
  <bm-layout title="商品入库" header>
    <!-- 扫码二次验证 输入二维码弹窗 -->
    <bm-modal
      :visible="verifyCode"
      :height="260"
      :closable="false"
      :mask-closable="false"
      ok-text="确认提交"
      :is-cancel-text="false"
      :on-ok="handleSubmit"
      title="扫码验证"
    >
      <view class="verify-code">
        <view class="form-item-control-flex">
          <input
            class="control"
            placeholder="请输入验证码"
            :value="code"
            @input="(event) => handleChange(event)"
          />
        </view>
        <view class="form-remarks">
          当出现此弹窗时，我们需要对扫码商品的二维码进行校验，
          请输入商品二维码下方的验证码，以参加后续抽奖。
        </view>
      </view>
    </bm-modal>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import { mapState } from "vuex";
import {
  getUrlPrames,
  getScanLocation,
  startScan,
  scanSecondVerify,
} from "@/utils/common";
import "./index.scss";
export default {
  name: "Index",
  components: {},
  data() {
    return {
      // 码信息
      barCode: "",
      verifyCode: false, // 码的二次验证
      selfLocation: {},
      code: "", // 二次验证验证码
    };
  },
  computed: mapState({
    continueUnpacking: (state) => state.app.continueUnpacking,
  }),
  onShow() {
    // 扫码有红包 - 继续扫码
    if (this.continueUnpacking) {
      this.goScancode();
      this.$store.commit("continueUnpacking", false);
    }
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
          let barCode = e.result;
          // 如果是带链接的码儿 解析一下参数
          if (barCode.includes("https://crm3-cps-terminal.biz-united.com.cn")) {
            const params = getUrlPrames({ url: e.result });
            const { code } = params;
            barCode = code;
          }
          this.barCode = barCode;
          const verify = await scanSecondVerify();
          // 验证 是否需要输入二维码验证码信息verify = true 的时候才需要
          if (verify) {
            this.verifyCode = true;
          } else {
            if (barCode) {
              startScan({
                barCode: barCode,
                location: _this.selfLocation,
              }, this.whitoutReward);
            }
          }
        },
        fail: () => {
          Taro.navigateBack();
        },
      });
    },
    // 输入事件
    handleChange(event) {
      this.code = event.target ? event.target.value : event;
    },
    // 验证二次验证
    handleSubmit() {
      if (!this.code.length) {
        Taro.showToast({
          title: "验证码不能为空",
          icon: "none",
        });
        return;
      }
      startScan({
        authCode: this.code,
        barCode: this.barCode,
        location: this.selfLocation,
      }, this.whitoutReward);
    },
    // 没有奖励的时候返回上一页面
    whitoutReward() {
      Taro.navigateBack();
    }
  },
};
</script>
