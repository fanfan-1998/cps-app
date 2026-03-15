<template>
  <div class="scanData">
    <view  class="depot-box">
      <view class="depot-box-item depot-box-item-left">
        <view class="depot-box-item-text">
          <view class="depot-item-number">{{depotData.depotIn.value}}</view>
          <view class="depot-item-title">{{depotData.depotIn.title}}</view>
        </view>
        <view class="depot-box-item-icon"></view>
      </view>
      <view class="depot-box-item depot-box-item-right">
        <view class="depot-box-item-text">
          <view class="depot-item-number">{{depotData.depotOut.value}}</view>
          <view class="depot-item-title">{{depotData.depotOut.title}}</view>
        </view>
        <view class="depot-box-item-icon"></view>
      </view>
    </view>
  </div>
</template>

<script>
import "./index.scss"
export default {
  name: "scan-data",
  data() {
    return {}
  },
  props: {
    depotData: {
      type: Object,
      default: () => {
        return {
          depotIn: {
            title: "合规商品入库数",
            value: "0箱0盒"
          },
          depotOut: {
            title: "合规商品出库数",
            value: "0箱0盒"
          }
        }
      },
    }
  }
}
</script>