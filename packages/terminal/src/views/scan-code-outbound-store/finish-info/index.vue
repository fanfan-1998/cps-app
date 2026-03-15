<template>
  <bm-layout
    title="出库完成"
    :header="true">
    <view class="finish-list-page">
      <view class="finish-list-top">
        <view>
          <text style="margin-right: 10px;">本次出库扫码数量: </text>
          <text >{{scanCodeData.data.length}}</text>
<!--          <text >{{scanCodeData.productStatistics.boxCount}}箱</text>-->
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
      <view class="list" v-for="item in scanCodeData.data" :key="item.productCode">
        <view class="list-card">
          <view><text class="">产品编码</text><text class="value">{{item.productCode}}</text></view>
          <view><text>产品名称</text><text class="value">{{item.productName}}</text></view>
          <view><text>码类型</text><text class="value">{{item.codeTypeName}}</text></view>
          <view><text>码信息</text><text class="value">{{item.barcode}}</text></view>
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
      scanCodeData: {}
    }
  },
  created() {
    this.scanCodeData =  wx.getStorageSync('scanCodeInfo')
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
