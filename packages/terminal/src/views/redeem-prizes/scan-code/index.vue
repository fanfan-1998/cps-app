<template>
  <bm-layout
    title="扫码兑奖"
    :header="true"
    :is-bg-color="true"
    :visible="true"
    class-name="index-page"
  >
    <div class="camera-box">
      <camera mode="scanCode" @scancode="scancode" flash="auto" frame-size="large" class="scan-view">
        <view class="scan-wrap">
          <view class="scan-line"></view>
        </view>
      </camera>
      <div class="hint">请扫描消费者兑奖二维码</div>
    </div>
    <div class="page-center-box">
      <scroll-view     :scroll-y="true"
                       scroll-with-animation
                       style="height: 48vh"
                       :scroll-top="0"
                       :lower-threshold="50"
                       :upper-threshold="50">
        <div v-for="(i, index) in scanCodeList" :key="index" class="list-item_box">
          <img :src="i.materialPicture" alt="">
          <div class="info-text_box">
            <p><span class="label_box">产品编码</span><span class="value_box">{{ i.materialCode }}</span></p>
            <p><span class="label_box">产品名称</span><span class="value_box">{{ i.materialName }}</span></p>
            <p><span class="label_box">兑奖数量</span><span class="value_box">{{i.amount}}</span></p>
          </div>
        </div>

      </scroll-view>
    </div>
    <div class="page-button-box">
      <div  class="button-sxg" @click="submit">确认兑换</div>
    </div>
  </bm-layout>

</template>

<script>
import './index.scss'
import Taro from "@tarojs/taro";
import request from "../../../utils/request";
import { getImageBaseUrl } from "../../../utils/common";
const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = "/images/playableDemo/preview.mp3"
export default {
  name: "index",
  data() {
    return {
      baseImageUrl: getImageBaseUrl(),
      scanCodeList: [],
      isTf: false, // 扫码间隔
      result: {}, // 扫码结果
    }
  },
  onShow() {
    // this.getData({"data":"clUZ4OJ13nxCFnWcSHiH08HdwcUAzU1q1ZAW3PaxXFoIi9+4oxzWoAx6OeqWq/tishQrEqmvwLAEv1BTCV4mOsdpROYeP31MX1bzTLyfNLIaodX/ljgAU1pxA82/EDM16BcCoaXplgNUPPnIOruG6A==","publicKey":"dsv9lzDWeydPHo7GCzxMiJN/LlHLlJq2IDSoilHpTpU2zhZ071aRctzMhQyKH3b5aTxhwvw9Q3HLkogkc0z/rj5DfxJTuK71Kv6EUDKvrr8FodEr+RKJXPFxBJEk8qdD2/DdGZDKogwGTcAaN8QLuOpfePL3ab26UXcTnNgTmqk="})
    // this.getData({code: 'BGNYFQHAIOPCUCPB', type: '3'})
  },
  methods: {
    /**
     * 扫码
     * @param {*} event
     */
    scancode(event) {
      // 2秒扫一次  一次只能扫一个码
      if (this.isTf || this.scanCodeList.length > 0) return;
      this.isTf = true;

      wx.vibrateShort(); // 触发手机振动
      innerAudioContext.play(); // 提示音
      // const result = event.detail.result; // 获取校验扫描结果
      const result = this.getParams(event.detail.result)
      this.result = {
        ...result,
        businessCode: result.code
      }
      console.log(result,'扫码结果');
      this.repetitionScanCodeTime(2000)
      this.getData(result)
      // const code = this.analysisCode(result)
      //
      // if (this.data.type === "delivery") { // 出库
      //   this.scanCodeDelivery(code)
      // }
      // if (this.data.type === "subtract") { // 扣减
      //   this.scanCodeSubtract(code)
      // }

    },

    getParams(result) {
      let obj = {}
      result.split("&").forEach((item) => {
        const key = item.split("=")[0];
        const value = decodeURIComponent(item.split("=")[1]);
        obj[key] = value;
      });
      return obj
    },

    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData(params) {
      // const res = await request.post("/crm-cps-mobile/v1/gift/rewardGiftInfo/findByScanQRCode", params)
      let res = await request.get("/crm-cps-mobile/v1/reward/mall/coupons/findByBusinessCode", {...params, businessCode: params.code})
      res = res.map(item => {
        item.materialPicture = item.materialPicture?this.baseImageUrl+item.materialPicture+'.id':''
        return item
      })
      // this.scanCodeList = this.scanCodeList.concat(res)
      this.scanCodeList = res
      console.log(this.scanCodeList,'list');
    },

    /**
     * 扫码间隔
     * @param {*} time
     */
    repetitionScanCodeTime(time) {
      setTimeout(() => {
        this.isTf = false;
      }, time)
    },

    /**
     * 确认兑换
     * @returns {Promise<void>}
     */
    async submit() {
      if (!this.result.businessCode) {
        wx.showToast({
            title: '请先扫码',
            icon: 'none'
        })
        return
      }
      const _this = this
      wx.showModal({
        title: '提示',
        content: '确认兑换？',
        async success (res) {
          if (res.confirm) {
            // const res = await request.post('/crm-cps-mobile/v1/gift/rewardGiftCash/createNew', {..._this.scanCodeList[0]})
            const res = await request.post('/crm-cps-mobile/v1/reward/mall/coupons', {..._this.result})
            wx.showToast({
              title: '兑换成功',
              icon: 'none',
            })
            setTimeout(() => {
              wx.navigateBack()
            }, 1000)
          } else if (res.cancel) {
          }
        }
      })
    },

  }
}
</script>

<style scoped>

</style>
