<script>
import Taro from '@tarojs/taro';
import "./index.scss"
import searchInput from "@/components/search-input/index.vue";
import request from "@/utils/request";

export default {
  components: {searchInput},
  data() {
    return {
      orderInfo: {},
      productList: [],
      pageName: '',
      openRequest: true,
    }
  },
  onLoad(options) {
    this.sourceType = options.sourceType;
    this.pageName = options.pageName;
    const pages = Taro.getCurrentPages()
    const pageIndex = pages.length - 1
    const eventChannel = pages[pageIndex].getOpenerEventChannel()
    eventChannel.on("getOrderInfo", (params) => {
      this.orderInfo = {...params}
      params.detailAddList.forEach(item => this.productList.push(JSON.parse(JSON.stringify(item))))
      if(options.pageName === 'record') {
        this.getScanCodeHistory()
      }
    })
  },

  methods: {

    /**
     * 查询 入库 记录
     * @returns {Promise<void>}
     */
    async getScanCodeHistory() {
      if(!this.openRequest) return ;
      this.openRequest = false;
      Taro.showLoading({title: '加载中...'})
      const res = await request.get("/crm-octm/v1/receipt/findByDeliveryCode", {deliveryCode: this.orderInfo.deliveryCode})
      const recordList = res.map(item => item.detailVos).flat()
      this.productList.forEach(product => {
        const productRecord = recordList.filter(record => product.productCode === record.productCode)
        this.$set(product, 'recordList', productRecord.reduce((acc, item) => {
          if(acc[item.productBatch]) {
            acc[item.productBatch] = acc[item.productBatch] + item.currentReceiptQuantity
          } else {
            acc[item.productBatch] = item.currentReceiptQuantity
          }
          return acc
        }, {}))
      })
      Taro.hideLoading()
      this.openRequest = true;
    },

    /**
     * 去扫码
     */
    goPage() {
      Taro.navigateTo({
        url: `/views/scan-code/index?type=${this.sourceType === '3' ? 'scanCodeWarehousing' : 'salesReturn'}&sourceType=${this.sourceType}`,
        success: res => {
          this.sourceType === '2' && res.eventChannel.emit('getDataSalesReturn', {type: 'source', data: this.orderInfo});
          this.sourceType === '3' && res.eventChannel.emit('getDataWarehousing', {type: 'default', data: this.orderInfo});
        }
      })
    },

    /**
     * 查询
     * @param e
     */
    confirmInputSearch(e) {
      const keyword = e.detail.value;
      console.log(keyword, 'confirmInputSearch');
      if(keyword) {
        this.productList = this.orderInfo.detailAddList.filter(item => item.goodsName.indexOf(keyword) > -1 || item.goodsCode.indexOf(keyword) > -1 || item.price.toString().indexOf(keyword) > -1);
      } else {
        this.productList = this.orderInfo.detailAddList
      }
    }
  }
}
</script>

<template>
  <bm-layout :title="pageName === 'record' ? '入库记录' : '发货单详情'" :header="true" style="height: 100%">
    <div class="delivery-order-product-info">
      <div class="search-box">
        <search-input placeholder="请输入商品价格/名称/编码" @confirm="confirmInputSearch"></search-input>
      </div>
      <div class="content-right_product">
        <div class="item_product" v-for="(i, index) in productList" :key="index">
<!--          <img src="" alt="">-->
          <div class="item_product_right">
            <div class="top">
              <div class="product_title">{{ i.goodsName }}</div>
              <div style="display: flex;">
                <div class="product_code">{{ i.goodsCode }}</div>
              </div>
              <div>
                <text>发货数量</text>
                <text class="value-info">x {{ i.deliveryQuantity }}</text>
              </div>
              <div>
                <text>规格</text>
                <text class="value-info">{{ i.spec }}</text>
              </div>
              <div>
                <text>价格</text>
                <text class="value-info">￥{{ i.retailPrice || 0 }}</text>
              </div>
            </div>
            <div style="margin-top: 30rpx" v-if="i.recordList && JSON.stringify(i.recordList) !== '{}'">
              <div class="product_title" style="font-weight: 400">入库记录</div>
              <div class="table" >
                <div class="row table-header">
                  <span>批次</span>
                  <span>已入库数量</span>
                </div>
                <div class="row table-body" v-for="(record, key) in i.recordList">
                  <span class="value-info">{{ key }}</span>
                  <span class="value-info">x {{ record }}</span>
                </div>
              </div>
            </div>
            </div>

        </div>
        <div v-if="!productList.length" class="placeholder">
          <img src="../../../assets/images/not-data.png" alt="" />
          <span>暂无商品</span>
        </div>
      </div>
      <div class="button_content" v-if="orderInfo.allow">
        <div @click="goPage" class="button-sxg">去扫码</div>
      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
