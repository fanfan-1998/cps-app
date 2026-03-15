<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-18 15:15:33
 * @Description: 空白页
-->
<template>
  <bm-layout title="" class-name="scan-blank-page">
    <view class="pic"> </view>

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
import {
  getUrlPrames,
  getBaseUrl,
  getLocation,
  startScan,
  scanSecondVerify,
} from "@/utils/common";
import { mapState } from "vuex";
import QQMapWX from "../../utils/qqmap-wx-jssdk.min.js";
import { scan } from "../../api";
import request from "@/utils/request";
import "./index.scss";

export default {
  name: "ScanBlank",
  data() {
    return {
      ifCanScan: false,
      barCode: "",
      scanLocation: {
        latitude: null,
        longitude: null,
      },
      enterType: "2", // 录入类型：1-手动，2-扫码
      selfLocation: {
        latitude: 0,
        longitude: 0,
      },
      // 二次验证码 弹窗
      verifyCode: false,
      code: "",
    };
  },
  mounted() {
    if (!process.env.TARO_ENV === "weapp") {
      // await getSignature();
      // 公众号获取扫码定位
      // await this.getWxJSSDK("getLocation");
    } else {
      this.handleGetLocation();
    }
  },
  onTabItemTap(item) {
    this.goScancode();
  },

  methods: {
    // 扫码
    goScancode() {
      if (!this.ifCanScan) {
        return;
      }
      this.ifCanScan = false;
      const _this = this;
      Taro.scanCode({
        success: (e) => {
          const { errMsg, result } = e;
          // 扫码成功
          if (result) {
            // 如果是带链接的码儿，需要获取参数
            if (
              result.includes("https://crm3-cps-terminal.biz-united.com.cn")
            ) {
              const params = getUrlPrames({ url: result });
              const { code } = params;
              _this.barCode = code;
            } else {
              _this.barCode = e.result;
            }
            if (this.barCode) {
              _this.scan();
            }
          }
          // 扫码失败
          if (errMsg === "scanCode:fail") {
            Taro.hideLoading();
            Taro.showToast({
              title: "扫码失败，请重新扫码！",
              icon: "none",
              duration: 3000,
            });
          }
          this.ifCanScan = true;
        },
        fail: (err) => {
          this.ifCanScan = true;
          Taro.hideLoading();
          Taro.showToast({
            title: "未能识别的二维码，请重新扫码！",
            icon: "none",
            duration: 3000,
          });
        },
      });
    },
    // 扫码
    async scan(prames = {}) {
      const _this = this;
      const verify = await scanSecondVerify();
      // 验证 是否需要输入二维码验证码信息verify = true 的时候才需要
      if (verify) {
        this.verifyCode = true;
      } else {
        startScan({
          barCode: this.barCode,
          location: this.selfLocation,
          enterType: "2",
          scanAction: "consumer_scan_code",
        });
      }
    },
    // 获取位置信息
    async handleGetLocation() {
      this.selfLocation = await getLocation();
      this.ifCanScan = true;
      this.goScancode();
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
        enterType: "2",
        scanAction: "consumer_scan_code",
      });
    },
    // 输入事件
    handleChange(event) {
      this.code = event.target ? event.target.value : event;
    },
  },
};
</script>
