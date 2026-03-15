<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:32:11
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-09-19 11:27:02
 * @Description: 协议详情
-->
<template>
  <bm-layout title="协议详情" :header="true">
    <view class="sign">
      <view class="sign-box">
        <canvas id="sign" canvas-id="sign" @touchstart="signStart" @touchmove="signMove" @touchend="signEnd"
          @touchcancel="signEnd" type="2d" :disable-scroll="true" />
      </view>
      <view class="sign-btn">
        <at-button type="secondary" :on-click="clear"> 重写 </at-button>
        <at-button type="secondary" :on-click="confirm"> 取消签名 </at-button>
        <at-button type="primary" :on-click="save"> 签名完成 </at-button>
      </view>
      <!-- <at-modal
      :is-opened="isOpened"
      title="取消签署"
      cancel-text="取消"
      confirm-text="确认"
      :on-close="handleClose"
      :on-cancel="handleCancel"
      :on-confirm="handleConfirm"
      content="请确认是否取消当前签署协议操作"
    /> -->
      <bm-modal :visible="isOpened" :on-cancel="handleClose" :on-ok="handleConfirm" :closable="false" title="取消签署"
        content="请确认是否取消当前签署协议操作？" />
    </view>
  </bm-layout>
</template>

<script>
import Taro, { eventCenter } from "@tarojs/taro";
import request from "@/utils/request";
import { agreement } from "@/api";
import { getEnvs, getBaseUrl } from "@/utils/common";
import SignaturePadOrign from "./utils/signature_pad";
import "./index.scss";

export default {
  name: "Sign",
  components: {},
  data() {
    return {
      state: {
        ...getEnvs(),
      },
      params: {},
      isOpened: false,
      tempFilePath: "",
      canvas: null, // canvas对象
      signature: null, // 签名实例
      isFirstSubmit: true,
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.params = params;
    this.signature = new SignaturePadOrign({
      onEnd: this.end,
    });
  },
  mounted() {
    const { isWEAPP, isWEB } = this.state;
    if (isWEAPP) {
      const onReadyEventId = Taro.getCurrentInstance().router.onReady;
      eventCenter.once(onReadyEventId, () => {
        Taro.createSelectorQuery()
          .select("#sign")
          .fields({ node: true, size: true })
          .exec((res) => {
            let { pixelRatio } = Taro.getSystemInfoSync();
            const canvas = res[0].node,
              width = res[0].width,
              height = res[0].height;
            canvas.width = width * pixelRatio;
            canvas.height = height * pixelRatio;
            this.canvas = canvas;
            this.init();
          });
      });
    } else if (isWEB) {
      Taro.nextTick(() => {
        setTimeout(() => {
          let { pixelRatio } = Taro.getSystemInfoSync();
          let el = document.getElementById("sign");
          let width = el.getBoundingClientRect().width * pixelRatio;
          let height = el.getBoundingClientRect().height * pixelRatio;

          this.canvas = el.querySelector("canvas");
          this.canvas.setAttribute("width", `${width}px`);
          this.canvas.setAttribute("height", `${height}px`);
          this.canvas.setAttribute("style", "");

          this.init();
        }, 100);
      });
    }
  },
  methods: {
    confirm() {
      this.isOpened = true;
    },
    clear() {
      this.signature.clear();
    },
    // 初始化签名
    init() {
      this.signature.init(this.canvas);
    },
    // 开始
    signStart(e) {
      this.signature.handleTouchStart(e);
    },
    // 移动
    signMove(e) {
      this.signature.handleTouchMove(e);
    },
    // 结束
    signEnd(e) {
      this.signature.handleTouchEnd(e);
    },
    // 保存
    save() {
      const {
        destHeight,
        destWidth,
        startCoordinate: { x, y },
        endCoordinate,
      } = this.signature.canvasSize;
      if (this.isFirstSubmit) {
        Taro.canvasToTempFilePath({
          canvasId: "sign",
          canvas: this.canvas,
          x,
          y,
          width: destWidth,
          height: destHeight,
          destHeight,
          destWidth,
          // x: 100,
          // y: 200,
          // width: 90,
          // height: 30,
          // destHeight: 60,
          // destWidth: 180
        })
          .then((res) => {
            this.upload(res.tempFilePath, (data) => {
              let file = data ? data[0] : null;
              this.handleSign(file);
            });
          })
          .catch((e) => { });
      }
      this.isFirstSubmit = false;
    },
    // 上传图片
    upload(base64, callback) {
      Taro.showLoading({
        title: "签名上传中...",
        mask: true,
      });

      let { code } = this.params;
      request.upload({
        name: "file",
        fileName: `${code}_sign.png`,
        filePath: base64,
        url: agreement.SIGNUPLOAD,
      }).then((res) => {
        console.log(res, '222')
        callback && callback(res);
      })
    },
    // 签署
    handleSign(file) {
      Taro.showLoading({
        title: "签署中...",
        mask: true,
      });
      if (!file) return;
      let { code } = this.params;
      let { fileName, id } = file;
      request.post(agreement.SIGN, {
        templateCode: code,
        signatureFilename: fileName,
        signaturePath: id
      }).then((res) => {
        if (res === undefined) {
          Taro.hideLoading()
          Taro.showToast({
            title: '签署成功',
            icon: 'success',
            duration: 3000
          });
          setTimeout(() => {
            Taro.redirectTo({
              url: `/views/agreement/index?current=1`
            });
          }, 1500);
        } else {
          this.isFirstSubmit = true;
          // Taro.showToast({
          //   title: '签署失败',
          //   icon: 'none'
          // });
        }
      }).catch(err => {
        Taro.hideLoading()
        Taro.showToast({
          title: err.message || '签署失败',
          icon: 'none',
          duration: 3000
        });
        console.log(err, 'err')
      });
    },
    // 取消
    end(e, ctx) {
      //ctx.draw();
    },
    handleClose() {
      this.isOpened = false;
    },
    handleCancel() {
      this.isOpened = false;
      this.goPage();
    },
    handleConfirm() {
      this.goPage();
    },
    // 返回协议列表
    goPage() {
      Taro.redirectTo({
        url: "/views/agreement/index",
      });
    },
  },
};
</script>
