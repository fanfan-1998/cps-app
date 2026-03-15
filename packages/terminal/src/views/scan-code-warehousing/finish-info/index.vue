<template>
  <bm-layout
    title="入库完成"
    :header="true">
    <view class="finish-list-page">
      <view class="finish-list-top">
        <view>
          <text style="margin-right: 10px;">本次入库{{orderType || ""}}数量: </text>
          <text >{{total}}</text>
<!--          <text >{{scanCodeData.productStatistics.smllBoxCount}}中盒</text>-->
<!--          <text >{{scanCodeData.productStatistics.miniboxCount}}小盒</text>-->
<!--          <text >{{scanCodeData.productStatistics.bagCount}}袋</text>-->
        </view>
        <view>
<!--          <text style="margin-right: 10px;">赠品: </text>-->
<!--          <text >{{scanCodeData.giftStatistics.boxCount}}箱</text>-->
<!--          <text >{{scanCodeData.giftStatistics.smllBoxCount}}中盒</text>-->
<!--          <text >{{scanCodeData.giftStatistics.miniboxCount}}小盒</text>-->
<!--          <text >{{scanCodeData.giftStatistics.bagCount}}袋</text>-->
        </view>
      </view>
      <view class="list" >
        <view class="list-card" v-for="item in scanCodeData.data" :key="item.productCode">
          <view><text class="">产品编码</text><text class="value">{{item.productCode}}</text></view>
          <view><text>产品名称</text><text class="value">{{item.productName}}</text></view>
          <view><text>码类型</text><text class="value">{{item.codeTypeName}}</text></view>
          <view><text>批次号</text><text class="value">{{item.productBatch}}</text></view>
          <view><text>码信息</text><text class="value">{{item.barcode}}</text></view>
          <view><text>扫码数量</text><text class="value">{{item.quantity}}</text></view>
        </view>
      </view>
      <view class="button-box">
        <div class="toBlack button-sxg"  @click="backHome">返回首页</div>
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
        productStatistics:{
          boxCount: 0,
          smllBoxCount: 0,
          miniboxCount: 0,
          bagCount: 0,
        }
      },
      orderType:'',// 类型
    }
  },
  options(options) {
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
    this.scanCodeData =  wx.getStorageSync('scanCodeInfo')
    this.total = this.scanCodeData.data.reduce((acc, item) => acc + item.quantity, 0)
  },
  methods: {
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

<style scoped>

</style>
