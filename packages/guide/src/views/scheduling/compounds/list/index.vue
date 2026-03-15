<template>
  <div class="itemList-box">
    <view class="itemList-item">
      <view class="itemList-row">
        <view class="itemList-label">标题</view>
        <view class="itemList-number">数据</view>
      </view>
      <view class="itemList-line"></view>
      <view class="itemList-btn">
        <view @tap="handleOnSign">
          查看详情
        </view>
      </view>
    </view>
  </div>
</template>

<script>
export default {
  name: "detail-list",
  props: {
    rule: {
      type: Array,
      default: () => [],
    },
    data: {
      type: Array,
      default: () => [],
    }
  },
  methods: {
    handleOnSign(item=[]) {
      console.log()
    }
  }
}
</script>