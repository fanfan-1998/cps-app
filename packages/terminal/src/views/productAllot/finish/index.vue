<template>
  <bm-layout
    title="调货记录"
    :header="true"
  >
    <div class="product-allot-detail">
      <div class="sales-return_box">
        <div class="title">
          您已完成调货单{{ type === 'out' ? '出库' : '入库' }}！详情：
        </div>
        <div class="product-allot-detail_card">
          <div class="card_title">
            {{ info.outTerminalName }}
          </div>
          <div class="down-icon">
            <img
              src="../../../assets/images/down.png"
              alt="down"
            >
          </div>
          <div class="card_title">
            {{ info.inTerminalName }}
          </div>
        </div>
      </div>

      <div class="sales-return_box">
        <div class="title">
          商品信息
        </div>
        <div class="product-allot-detail_card">
          <div class="product-list">
            <span>商品名称</span><span>总数量</span><span>本次入库数量</span>
          </div>
          <div
            v-for="(i, index) in info.mergeList"
            :key="index"
            class="product-list"
          >
            <span>{{ i.productName }}</span>
            <span>x{{ i.allQuantity }}</span>
            <span>x{{ i.currentQuantity }}</span>
          </div>
        </div>
      </div>

      <div class="sales-return_box">
        <div class="title">
          其它信息：
        </div>
        <div class="product-allot-detail_card">
          <div><span>单号</span><span>{{ info.allocationCode }}</span></div>
          <div><span>出库时间</span><span>{{ info.outDate }}</span></div>
          <div><span>操作人</span><span>{{ info.createName }}</span></div>
        </div>
      </div>
      <div
        class="page-button-box"
        @click="backHome"
      >
        <div class="button-sxg">
          返回首页
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import './index.scss'
export default {
  name: "Index",
  data() {
    return {
      info: {},
      type: {}
    }
  },
  onLoad(options) {
    console.log(options);
    this.type = options.type
    this.info = JSON.parse(options.data)
  },
  methods: {
    backHome() {
      console.log(2);
      Taro.reLaunch({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style scoped>

</style>
