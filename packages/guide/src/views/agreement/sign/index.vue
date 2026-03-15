<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:32:11
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-07 19:42:26
 * @Description: 协议详情
-->
<template>
  <bm-layout title="协议详情" :header="true">
    <view class="sign">
      <view class="sign-box">
        <canvas id="sign" canvas-id="sign" @touchstart="signStart" @touchmove="signMove" @touchend="signEnd"
          @touchcancel="signEnd" />
      </view>
      <view class="sign-btn">
        <at-button type="secondary" :on-click="clear">
          重写
        </at-button>
        <at-button type="secondary" :on-click="confirm">
          取消签名
        </at-button>
        <at-button type="primary" :on-click="save">
          签名完成
        </at-button>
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
        content="请确认是否取消当前签署协议操作？"></bm-modal>
    </view>
  </bm-layout>
</template>

<script>

import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { agreement } from "@/api";
import { getEnvs } from '@/utils/common'
import SignaturePadOrign from './utils/signature_pad';
import "./index.scss"

export default {
  name: "Sign",
  components: {},
  data() {
    return {
      state: {
        ...getEnvs()
      },
      params: {},
      isOpened: false,
      tempFilePath: "",
      canvas: null, // canvas对象
      signature: null // 签名实例
    };
  },
  created() {
    let { router: { params } } = Taro.getCurrentInstance();
    this.params = params;
    this.signature = new SignaturePadOrign({
      onEnd: this.end
    });
  },
  mounted() {
    const { isWEAPP, isWEB } = this.state
    if (isWEAPP) {
      const onReadyEventId = getCurrentInstance().router.onReady
      eventCenter.once(onReadyEventId, () => {
        const query = Taro.createSelectorQuery();
        query.select('#sign')
          .fields({ node: true, size: true })
          .exec((res) => {
            this.canvas = res[0].node, width = res[0].width, height = res[0].height;
            this.canvas.width = width;
            this.canvas.height = height;
            this.init();
          })
      })
    } else if (isWEB) {
      Taro.nextTick(() => {
        setTimeout(() => {
          let { windowHeight, windowWidth, pixelRatio } = Taro.getSystemInfoSync();

          let el = document.getElementById("sign");
          let width = el.getBoundingClientRect().width;
          let height = el.getBoundingClientRect().height;

          this.canvas = el.querySelector("canvas");
          this.canvas.setAttribute("width", `${width}px`);
          this.canvas.setAttribute("height", `${height}px`);
          this.canvas.setAttribute("style", "");

          this.init();
        }, 100)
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
      Taro.canvasToTempFilePath({
        canvasId: "sign"
      }).then(res => {
        this.upload(res.tempFilePath, (res) => {
          let { result } = res;
          let file = result ? result[0] : null;
          this.handleSign(file);
        });
      }).catch(e => {

      });
    },
    // 上传图片
    upload(base64, callback) {
      let { code } = this.params;
      const res = request.upload({
        name: "file",
        fileName: `${code}_sign.png`,
        filePath: base64,
        url: getBaseUrl(agreement.SIGNUPLOAD) + agreement.SIGNUPLOAD,
      })
      if (res) {
        callback && callback(JSON.parse(res));
      }
    },
    // 签署
    handleSign(file) {
      if (!file) return
      let { code } = this.params;
      let { fileName, url } = file;

      request.post(agreement.SIGN, {
        templateCode: code,
        signatureFilename: fileName,
        signaturePath: url
      }).then((res) => {
        if (res) {
          Taro.hideLoading()
          Taro.showToast({
            title: '签署成功'
          });
          Taro.redirectTo({
            url: `/views/agreement/index?current=1`
          });
        }
      });
    },
    // 取消
    end(e, ctx) {
      //ctx.draw();
    },
    handleClose() {
      this.isOpened = false
    },
    handleCancel() {
      this.isOpened = false
      this.goPage();
    },
    handleConfirm() {
      this.goPage();
    },
    // 返回协议列表
    goPage() {
      Taro.redirectTo({
        url: "/views/agreement/index"
      });
    }
  }
};
</script>
