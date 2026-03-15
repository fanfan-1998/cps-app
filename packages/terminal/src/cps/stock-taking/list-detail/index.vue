<script>
import request from "@/utils/request";
import Taro from "@tarojs/taro";

import "./index.scss"
export default {
  data() {
    return {
      detailData: {},
      dictObj: {},
    }
  },
  async onLoad(options) {
    await this.getDictCode()
    await this.getDetailData(options.inventoryCode)
  },
  methods: {
    // 数据字典
    async getDictCode(dictFields = ['stock_taking_approveStatus', 'stock_taking_type']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      this.dictObj = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString);
    },

    goProductPage(data) {
      Taro.navigateTo({
        url: `/cps/stock-taking/product-stock-taking-list/index?inventoryCode=${data.inventoryCode}&id=${data.id}&inventoryType=${data.inventoryType}`,
      })
    },

    /**
     * 获取详情
     * @param inventoryCode
     */
      async getDetailData(inventoryCode) {
      Taro.showLoading({title: '加载中...'})
      const res = await request.get("/crm-octm/v1/inventoryCheck/inventoryCheck/findByAllocationCode", {
        allocationCode: inventoryCode
      })
      console.log(res, this.dictObj);
      res.approveStatusName = this.dictObj.stock_taking_approveStatus.find(status => status.dictCode === res.approveStatus).dictValue
      res.inventoryTypeName = this.dictObj.stock_taking_type.find(status => status.dictCode === res.inventoryType).dictValue
      this.detailData = res
      Taro.hideLoading()
    },

    // 一键复制事件
    copyCDK(e) {
      console.log("复制兑换码");

      Taro.setClipboardData({
        data: e.currentTarget.dataset.inventoryCode,
        success(res) {
          Taro.showToast({title: "复制成功", icon: "none", duration: 2000})
        },
        fail(res) {
          Taro.showToast({title: "复制失败", icon: "none", duration: 2000})
        }
      })
    },
  }
}
</script>

<template>
  <bm-layout
    title="盘点详情"
    :header="true"
  >
    <div class="stock-taking-detail-page">
      <div class="stock-taking-detail-body">
        <div class="stock-taking-detail-top">
          <span>{{ detailData.approveStatusName }}</span>
        </div>
        <div class="stock-taking-detail-card">
          <div class="stock-taking-detail-card_title">
            基本信息
          </div>
          <div class="stock-taking-detail-card_row">
            <span class="label ordercode">盘点单号</span>
            <div class="copy_order">
              <span class="value">{{ detailData.inventoryCode }}</span><span class="divider">|</span><span
                class="copy-btn"
                :data-inventoryCode="detailData.inventoryCode"
                @tap="copyCDK"
              >复制</span>
            </div>
          </div>

          <div class="stock-taking-detail-card_row row_div">
            <span class="label">终端</span><span
              class="value"
            >{{ detailData.terminalName }}</span>
          </div>
          <div class="stock-taking-detail-card_row row_div">
            <span class="label">盘点类型</span><span
              class="value"
            >{{ detailData.inventoryTypeName }}</span>
          </div>

          <div class="stock-taking-detail-card_row row_div">
            <span class="label">盘点人</span><span
              class="value"
            >{{ detailData.inventoryPerson }}</span>
          </div>
          <div class="stock-taking-detail-card_row row_div">
            <span class="label">盘点时间</span><span
              class="value"
            >{{ detailData.inventoryTime }}</span>
          </div>
        </div>
        <div class="page-center">
          <div>
            <p>库存总数量</p>
            <p>{{ detailData.totalStockQuantity }}</p></div>
          <div>
            <p>实盘总数量</p>
            <p>{{ detailData.totalRealQuantity }}</p></div>
          <div>
            <p>盈亏数量</p>
            <p  class="color" :class="[detailData.totalDifQuantity >= 0 ?'toGreen' : 'toRed']">{{ detailData.totalDifQuantity >= 0 ? '+' : '' }}{{ detailData.totalDifQuantity }}</p>
          </div>
          <div>
            <p>调整总数量</p>
            <p>{{ detailData.totalManualQuantity || 0 }}</p></div>
        </div>
        <div class="product-list-head">
          盘点详情
        </div>
        <div class="product-list">
          <div
            v-for="(i, index) in detailData.mergeList"
            :key="index"
            class="list-card"
          >
            <div class="scan-code-info card-row">
              <img
                src=""
                alt="商品图片"
              >
              <div class="product-info">
                <span class="weight titleName">{{ i.productName }}</span>
                <span class="titleCode">{{ i.productCode }}</span>
                <p class="card-row row2">
                  <span class="label">建议零售价:</span>
                  <span>{{ i.productPrice }}</span>
                </p>
              </div>
            </div>
            <div class="info-table">
              <div class="table-row">
                <p class="column1">
                  <span>批次号</span>
                </p>
                <p><span>库存数量</span></p>
                <p><span>实盘数量</span></p>
                <p><span>盈亏数量</span></p>
                <p><span>最终调整</span></p>
              </div>
              <div
                v-for="(itemList, BatchIndex) in i.mergeDetailList"
                :key="i.productBatch + BatchIndex"
                class="table-row"
              >
                <p class="column1">
                  <span>{{ itemList.productBatch }}</span>
                </p>
                <p><span>{{ itemList.stockQuantity }}</span></p>
                <p><span>{{ itemList.realQuantity || 0 }}</span></p>
                <p>
                  <span
                    :class="[itemList.difQuantity >= 0 ?'toGreen' : 'toRed']"
                    class="color"
                  >{{ itemList.difQuantity >= 0 ? '+' : '' }}{{ itemList.difQuantity }}</span>
                </p>
                <p><span>{{ itemList.manualQuantity || 0 }}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="['temp_save'].includes(detailData.approveStatus)"
        class="page-button"
      >
        <div
          class="button-sxg"
          @click="goProductPage(detailData)"
        >
          编辑
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
