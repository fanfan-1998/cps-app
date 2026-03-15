<template>
  <div>
      <div class="card">
        <div>终端店铺信息</div>
        <div class="row">
          <input type="text" placeholder="请选择渠道">
          <view class="picker-item-icon">
            <bm-icon type="bm-down-line" />
          </view>
        </div>
        <div class="row">
          <input type="text" placeholder="请选">
          <view class="picker-item-icon">
            <bm-icon type="bm-down-line" />
          </view>
        </div>
      </div>
  </div>
</template>

<script>
export default {
  name: "index"
}
</script>
<style scoped lang="less">
  .card{
    padding: 32px;
  }
</style>
