<template>
  <bm-layout
    title="入库完成"
    :header="true">

    <view class="scan-finish-page">
      <view class="page-body">
        <img src="../../../assets/images/finish.png" mode="" />
        <view class="warning"> 成功提交本次入库！ </view>
        <view class="info-box">
          <view >
            <view class="value">
              <text>{{ total }}</text>
<!--              <text v-if="scanCodeData.productStatistics.smllBoxCount">{{scanCodeData.productStatistics.smllBoxCount}}中盒</text>-->
<!--              <text v-if="scanCodeData.productStatistics.miniboxCount">{{scanCodeData.productStatistics.miniboxCount}}小盒</text>-->
<!--              <text v-if="scanCodeData.productStatistics.bagCount">{{scanCodeData.productStatistics.bagCount}}袋</text>-->
            </view>
            <view>{{ orderType || "" }}</view>
          </view>
<!--          <view  v-if="scanCodeData.giftData.length">-->
<!--            <view class="value">-->
<!--              <text v-if="scanCodeData.giftStatistics.boxCount">{{scanCodeData.giftStatistics.boxCount}}箱</text>-->
<!--              <text v-if="scanCodeData.giftStatistics.smllBoxCount">{{scanCodeData.giftStatistics.smllBoxCount}}中盒</text>-->
<!--              <text v-if="scanCodeData.giftStatistics.miniboxCount">{{scanCodeData.giftStatistics.miniboxCount}}小盒</text>-->
<!--              <text v-if="scanCodeData.giftStatistics.bagCount">{{scanCodeData.giftStatistics.bagCount}}袋</text>-->
<!--            </view>-->
<!--            <view>赠品</view>-->
<!--          </view>-->
        </view>
      </view>
      <view class="button-box">
        <div class="button-sxg default"  @click="goShippingList">继续扫码</div>
        <div class="button-sxg default"  @click="goPage">查看本次扫码结果</div>
        <div class="button-sxg" @click="backHome">返回首页</div>
      </view>

    </view>
  </bm-layout>
</template>

<script>
import './index.scss'
export default {
  name: "index",
  data() {
    return {
      orderInfo: {},
      total: 0,
      scanCodeData: {
        giftStatistics: {
          boxCount: 0,  // 箱
          smllBoxCount: 0,  // 中盒
          miniboxCount: 0,  // 小盒
          bagCount: 0,  // 袋
        },
        productStatistics:{
          boxCount: 0,  // 箱
          smllBoxCount: 0,  // 中盒
          miniboxCount: 0,  // 小盒
          bagCount: 0,  // 袋
        }
      },
      orderType: '',// 类型
    }
  },
  onLoad(options) {
    this.orderInfo = JSON.parse(options.orderInfo);
    switch (this.orderInfo.orderType) {
        case "standard":
            this.orderType = '本品'
            break;
        case "free":
            this.orderType = '本品'
            break;
        case "0":
            this.orderType = '经销商订单'
            break;
    }
  },
  created() {
    const scanCodeInfo = wx.getStorageSync('scanCodeInfo')
    console.log('scanCodeInfo', scanCodeInfo);
    // const giftData  = scanCodeInfo.filter(i => i.giftFlag === 1) // 赠品
    // const productData  = scanCodeInfo.filter(i => i.giftFlag !== 1) // 本品
    const scanCodeData = this.scanCodeData

    //
    // const giftStatistics = scanCodeData.giftStatistics
    // giftData.map(i => {
    //   const type = i.codeTypeId.slice(-1)
    //
    //   if(type === '1') {
    //     giftStatistics.boxCount = giftStatistics.boxCount + 1
    //   }
    //   if(type === '2') {
    //     giftStatistics.smllBoxCount = scanCodeData.smllBoxCount + 1
    //   }
    //   if(type === '3') {
    //     giftStatistics.miniboxCount = giftStatistics.miniboxCount + 1
    //   }
    //   if(type === '4') {
    //     giftStatistics.bagCount =  giftStatistics.bagCount + 1
    //   }
    // })
    // const productStatistics = scanCodeData.productStatistics
    // productData.map(i => {
    //   const type = i.codeTypeId.slice(-1)
    //
    //   if(type === '1') {
    //     productStatistics.boxCount = productStatistics.boxCount + 1
    //   }
    //   if(type === '2') {
    //     productStatistics.smllBoxCount = productStatistics.smllBoxCount + 1
    //   }
    //   if(type === '3') {
    //     productStatistics.miniboxCount = productStatistics.miniboxCount + 1
    //   }
    //   if(type === '4') {
    //     productStatistics.bagCount =  productStatistics.bagCount + 1
    //   }
    // })
    scanCodeData.data = scanCodeInfo
    // scanCodeData.giftData = giftData
    // scanCodeData.productData = productData
    // scanCodeData.giftStatistics = giftStatistics
    // scanCodeData.productStatistics = productStatistics
    console.log('scanCodeInfo', scanCodeData)
    this.total = this.scanCodeData.data.reduce((acc, item) => acc + item.quantity, 0)

    this.scanCodeData = scanCodeData
    wx.setStorageSync('scanCodeInfo', scanCodeData)
  },
  methods: {
    goPage() {
      wx.reLaunch({
        url: '/views/scan-code-warehousing/finish-info/index?orderInfo=' + JSON.stringify(this.orderInfo),
      })
    },

    goShippingList() {
      wx.reLaunch({url: `/cps/shipping-list/index?sourceType=3&orderCode=${this.orderInfo.orderCode}&orderInfo=${JSON.stringify(this.orderInfo)}`})
    },

    backHome() {
      wx.removeStorage({
        key: 'scanCodeInfo',
      })
      wx.reLaunch({
        url: '/pages/index/index',
      })
    },
  }
}
</script>

<style scoped lang="less">

</style>
