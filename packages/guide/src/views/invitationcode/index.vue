<!--
 * @Author: your name
 * @Date: 2021-09-22 16:21:20
 * @LastEditTime: 2024-02-28 10:52:38
 * @LastEditors: Tang Hao
-->
<template>
  <bm-layout title="邀请码" header>
    <view class="invitation-wrapper">
      <view class="uesr-box">
        <view class="user-pic">
          <img :src="portraitUrl" />
        </view>
        <view class="user-info">{{ userName }}</view>
      </view>
      <canvas id="myQrcode" class="qrcode" canvasId="myQrcode" />

      <view class="bm-button bm-button-linear logout" @tap="handleSave">
        保存
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro, { eventCenter, getCurrentInstance } from "@tarojs/taro";
import wxQrcode from "../../utils/qrcode";
import "./index.scss";

export default {
  name: "invitation",
  data() {
    return {
      url: "",
      title: "",
      portraitUrl: process.env.IMAGES_BASE_URL + "/userAvater@2x.png", //头像
      userName: "测试用户", //用户名
      participatorCode: "",
      canvasWidth: 0,
      canvasHeight: 0,
      canvas: null,
    };
  },

  mounted() {
    const user = Taro.getStorageSync("userInfo")
      ? Taro.getStorageSync("userInfo")
      : {};
    if (user && Object.keys(user).length) {
      this.userName = user.participatorName;
      this.participatorCode = user.account;
    }
    this.drawQrCode();
  },
  methods: {
    drawQrCode() {
      const qrCodeString = 
        "https://crm3-cps-terminal.biz-united.com.cn/crm-cps-web/images/?id=" +
        this.participatorCode;
      const onReadyEventId = getCurrentInstance().router.onReady;
      eventCenter.once(onReadyEventId, () => {
        const query = Taro.createSelectorQuery();
        query
          .select(`#myQrcode`)
          .fields({ node: true, size: true })
          .exec((res) => {
            if (res && res[0]) {
              const { width, height, node } = res[0];
              this.canvasWidth = width;
              this.canvasHeight = height;
              this.canvas = node;
              wxQrcode({
                width,
                height,
                canvasId: "myQrcode",
                text: qrCodeString,
              });
            }
          });
      });
    },
    handleSave() {
      const _this = this;
      Taro.getSetting({
        success: function (res) {
          // 如果没有授权，则再次发起授权
          if (res.authSetting[`scope.writePhotosAlbum`]) {
            _this.canvasToImgSave();
          } else {
            Taro.showModal({
              title: "请求授权相册存储",
              content: "需要获取您的相册存储权限，请确认授权",
              success: (res) => {
                if (res.confirm) {
                  Taro.authorize({
                    scope: "scope.writePhotosAlbum",
                    success: (res) => {
                      _this.canvasToImgSave();
                    },
                    fail: (err) => {
                      console.log(err);
                    },
                  });
                } else if (res.cancel) {
                  console.log("你又取消了");
                }
              },
            });
          }
        },
      });
    },
    canvasToImgSave() {
      Taro.showLoading({
        title: "保存中...",
        mask: true,
      });
      const _this = this;
      Taro.canvasToTempFilePath({
        // canvas: 'myQrcode',
        canvasId: "myQrcode",
        x: 0,
        y: 0,
        width: _this.canvasWidth * 1,
        height: _this.canvasHeight * 1,
        destWidth: _this.canvasWidth * 2,
        destHeight: _this.canvasHeight * 2,
        success: (res) => {
          Taro.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: (res) => {
              Taro.hideLoading();
              Taro.showToast({
                title: "保存成功",
                icon: "none",
              });
            },
            fail: (err) => {
              Taro.hideLoading();
              Taro.showToast({
                title: "保存失败",
                icon: "none",
              });
            },
          });
        },
        fail: (err) => {
          Taro.hideLoading();
          Taro.showToast({
            title: "保存失败",
            icon: "none",
          });
        },
      });
    },
  },
};
</script>
