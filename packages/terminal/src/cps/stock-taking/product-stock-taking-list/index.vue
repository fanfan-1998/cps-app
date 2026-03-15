<script lang="ts">

import Taro from "@tarojs/taro";
import request from "@/utils/request";

import "./index.scss"

export default {
  name: "ProductStockTakingList",
  data() {
    return {
      listData: [],
      searchParams: {
        keyword: '',
      },
      pagination: {
        pageNumber: 1,
        totalPage: 0,
        pageSize: 10,
      },
      inventoryType: "", // 部分盘点part_check  全部盘点all_check
      id: "", // 盘点单id
      buttonClickable: true,
      manualQuantity: '', // 调整数量
      index: 0, // 第几个商品
      batchIndex: 0 // 第几个批次号
    }
  },
  onLoad(options) {
    console.log(options);
    this.inventoryType = options.inventoryType
    this.id = options.id
    if(options.inventoryCode) {
      this.searchParams.inventoryCode = options.inventoryCode;
      this.beforeSearch()
    }
  },
  onShow() {
    // this.buttonClickable = true
  },
  methods: {
    beforeSearch() {
      this.listData = []
      this.pagination.pageNumber = 1
      this.getData()
    },

    /**
     * 获取数据
     */
    async getData() {
      Taro.showLoading({title: '加载中...'})
      const res = await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck/findDetailByConditions", {
        ...this.pagination,
        ...this.searchParams,
      })
      if (this.pagination.pageNumber === 1) {
        this.listData = res.records;
      } else {
        this.listData = [...this.listData, ...res.records]
      }
      this.pagination.totalPage = res.pages
      Taro.hideLoading()
      console.log(this.listData);
    },

    /**
     * 保存盘点
     */
    async saveStockTaking() {
      await this.tempSaveStockTaking()
      const params = {
        id: this.id,
        inventoryCode: this.searchParams.inventoryCode,
      }
      Taro.showLoading({title: '提交中...'})
      await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck", params)
      Taro.reLaunch({
        url: '/cps/stock-taking/list/index',
      })
    },

    /**
     * 暂存盘点
     */
    async tempSaveStockTaking() {
      Taro.showLoading({title: '提交中...'})
      await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck/update", this.listData)
      Taro.showToast({
        title: '暂存成功',
        icon: 'none',
      })
    },

    /**
     * 删除数据
     */
    async deleteData(params) {
      Taro.showLoading({title: '提交中...'})
      await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck/deleteByBatch", params)
      this.beforeSearch()
      Taro.showToast({
        title: '删除成功',
        icon: 'none',
      })
    },

    /**
     * 下拉
     */
    listScroll() {
      const {pageNumber, totalPage} = this.pagination
      if(pageNumber < totalPage) {
        this.pagination.pageNumber = this.pagination.pageNumber + 1
        this.getData()
      }
    },

    /**
     * 校验是否可点击
     * @param fnName 执行函数名称
     * @param params 执行函数传参
     */
    async clickableVerify(fnName, params) {
      if(!this.buttonClickable) return;
      try {
        this.buttonClickable = false
        this[fnName] && await this[fnName](params);
      }  finally {
        setTimeout(() => {
          this.buttonClickable = true
          Taro.hideLoading()
        }, 1000)
      }
    },

    /**
     * 开启编辑
     * @param index
     * @param batchIndex
     */
    openInput(index, batchIndex) {
      this.index = index
      this.batchIndex = batchIndex
      this.manualQuantity = ''
      this.$refs.input.focus()
    },

    /**
     * 确认输入
     */
    inputConfirm() {
      const d = this.listData[this.index].mergeDetailList[this.batchIndex]
      if(d.manualQuantity < d.difQuantity) {
        d.manualQuantity = d.difQuantity
        Taro.showToast({title: '调整数量不能小于差异数量', icon: "none", duration: 2000})
        return
      }
    },

    /**
     * 输入调整数量
     */
    inputManualQuantity(e) {
      const input = e.target;
      const isValid = /^-?\d*$/.test(input.value);

      if (!isValid) {
        // 如果不合法，还原到上一次合法的值
        e.target.value = input.dataset.lastValid || '';
      } else {
        // 保存当前合法值
        input.dataset.lastValid = input.value;
      }
      console.log(input.dataset.lastValid )
      const d = this.listData[this.index].mergeDetailList[this.batchIndex]
      d.manualQuantity = Number(input.dataset.lastValid)
    },

    /**
     * 跳转扫码页
     */
    async goScanCodePage() {
      await Taro.navigateTo({
        url: `/views/scan-code/index?type=${this.inventoryType}&id=${this.id}&inventoryCode=${this.searchParams.inventoryCode}`,
      })
    },

    /**
     * 暂存盘点
     */
    async showConfirmModal(type, params) {
      const strategy = {
        'save': {
          FN: 'saveStockTaking',
          title: '确认保存?',
        },
        'temp': {
          FN: 'tempSaveStockTaking',
          title: '确认暂存?',
        },
        'delete': {
          FN: 'deleteData',
          title: '确认删除?',
        },
      }
      Taro.showModal({
        title: strategy[type].title,
        confirmText: "确认",
        cancelText: "取消",
        success: (res) => {
          if(res.confirm) {
            this.clickableVerify(strategy[type].FN, params)
          }
        }
      })
    },

  }
}
</script>

<template>
  <bm-layout
    title="盘点列表"
    :header="true"
  >
    <div class="stockTakingDetail">
      <div class="search-content">
        <div class="search-row-input">
          <input
            v-model="searchParams.keyword"
            placeholder="请输入商品名称/编码"
            type="text"
            @confirm="beforeSearch"
          >
          <div @click="beforeSearch">
            <i class="iconfont bm-search" />
            <span>查询</span>
          </div>
        </div>
      </div>
      <div class="product-list">
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          style="height: 100%;"
          :scroll-top="0"
          :lower-threshold="50"
          :upper-threshold="50"
          @scrolltolower="listScroll"
        >
          <div
            v-for="(i, index) in listData"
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
                v-for="(itemList, batchIndex) in i.mergeDetailList"
                :key="i.productBatch + batchIndex"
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
                <p
                  class="number-box"
                  @click="openInput(index, batchIndex)">
                  <span>{{ itemList.manualQuantity || 0 }}</span>
                </p>
                <p
                  class="delete-button"
                  @click="showConfirmModal('delete', {inventoryCode: i.inventoryCode, productBatch: itemList.productBatch,productCode: i.productCode, index, batchIndex})">删除</p>
              </div>
            </div>
          </div>
        </scroll-view>
      </div>
      <div class="page-bottom-button">
        <div
          class="button-sxg"
          @click="clickableVerify('goScanCodePage')"
        >
          继续盘点
        </div>
        <div
          class="button-sxg default"
          @click="showConfirmModal('temp')"
        >
          暂存
        </div>
        <div
          class="button-sxg"
          @click="showConfirmModal('save')"
        >
          完成盘点
        </div>
      </div>
      <input class="input-edit" v-model="manualQuantity" type="text" ref="input" @input="inputManualQuantity" @blur="inputConfirm">
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
