<template>
  <bm-layout
    title="商品调拨"
    :header="true"
  >
    <div class="productAllot-page">
      <div class="switch-box">
        <div
          v-for="i in switchTabs"
          :key="i.value"
          :class="{'checked': i.value === tabsValue}"
          @click="checkTab(i.value)"
        >
          {{ i.label }}
        </div>
      </div>
      <div class="search-content">
        <div class="search-row-input">
          <input
            v-model="searchParams.allocationCode"
            placeholder="请输入调拨单号"
            type="text"
            @confirm="beforeSearch"
          >
          <div @click="beforeSearch()">
            <i class="iconfont bm-search" />
            <span>查询</span>
          </div>
        </div>
      </div>
      <scroll-view
        :scroll-y="true"
        scroll-with-animation
        style="height: 65vh;margin-top: 10px;"
        :scroll-top="0"
        :lower-threshold="50"
        :upper-threshold="50"
        @scroll="listScroll"
      >
        <div class="page-center">
          <!-- listData -->
          <div
            v-for="(i,index) in listData"
            :key="index"
            class="page-center-card"
          >
            <div @click="goPage(`/views/productAllot/detail/index?allocationCode=${i.allocationCode}&status=${tabsValue}` )">
              <div class="page-center-row card-title">
                <p><span class="label">调拨单编号:</span><span class="value ml12">{{ i.allocationCode }}</span></p>
                <p :class="{
                  'toYellow': ['temp_save', 'wait_approve', 'recover', '1', '2'].includes(i.approveStatus),
                  'toBlue': ['pass', '3'].includes(i.approveStatus),
                  'toRed': i.approveStatus === 'reject',
                }">{{ i.approveStatusName }}</p>
              </div>
              <div
                v-if="tabsValue === '1'"
                class="card-title pl10">
                <span class="toCircle">调拨类型</span><span class="color222 ml12">{{ i.allocationTypeName }}</span>
              </div>
              <div class="blackblock">
                <p class="page-center-row">
                  <span class="label">出库时间</span><span class="value">{{ i.outDate }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">出库终端名称</span><span class="value">{{ i.outTerminalName }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">出库终端编码</span><span class="value">{{ i.outTerminalCode }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">入库终端名称</span><span class="value">{{ i.inTerminalName }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">入库终端编码</span><span class="value">{{ i.inTerminalCode }}</span>
                </p>
              </div>
              <div class="product-list">
                <p><span class="label">商品信息</span></p>
                <p
                  v-for="(product, productIndex) in i.mergeList"
                  :key="productIndex"
                  class="page-center-row"
                >
                  <span class="label">{{ product.productName }}</span><span class="value">x{{ product.allQuantity }}</span>
                </p>
              </div>
            </div>
            <div class="item-card-button">
              <div
                v-if="tabsValue === '2' && ['1', '2'].includes(i.approveStatus )"
                class="button-sxg btn1"
                @click.stop="buildScanPageData('/views/scan-code/index?type=productAllotStockEnter', i, 'getDataAllot')"
              >
                去入库
              </div>
              <div
                v-if="tabsValue === '1' && ['temp_save', 'recover'].includes(i.approveStatus)"
                class="button-sxg btn1"
                @click.stop="goPage('/views/productAllot/puts-in-storage-confirm/index?operationType=edit', i, 'getDetailData')"
              >
                {{ i.approveStatus === 'recover' ? '编辑' : '去出库' }}
              </div>
              <div
                v-if="tabsValue === '1' && i.approveStatus === 'wait_approve'"
                class="button-sxg btn1"
                @click.stop="recoverData(i)"
              >
                追回
              </div>
            </div>
          </div>
        </div>
      </scroll-view>
      <div class="page-button">
        <div
          v-if="tabsValue === '1'"
          class="button-sxg btn2"
          @click="goPage('/views/productAllot/shop-nearby/index')"
        >
          创建调拨单
        </div>
        <div
          v-if="tabsValue === '2'"
          class="button-sxg btn2"
          @click="goPage('/views/productAllot/shop-nearby/index?type=view')"
        >
          查询附近可调货门店
        </div>
      </div>
      <div
        class="float-button"
        @click="modalShow= true"
      >
        筛
      </div>
    </div>
    <modal
      :show="modalShow"
      @confirm="beforeSearch"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro"
import modal from "../components/modal"
import './index.scss'
import request from "../../../utils/request";
export default {
  name: "ProductAllotList",
  components: {
    modal
  },
  data() {
    return {
      switchTabs: [
        {
          label: '出库记录',
          value: '1',
        },{
          label: '入库记录',
          value: '2',
        },
      ],
      tabsValue: '1',
      listData: [],
      pagination: {
        pageNumber: 1,
        pageSize: 10,
        totalPage:0
      },
      searchParams: {
        returnCode: ''
      },
      modalShow: false,
      openRequest: true,
    }
  },

  async onShow() {
    await this.getDictList()
    await this.beforeSearch()
  },
  methods: {

    async getDictList() {
      const str = 'dictTypeCodeList=allocation_approve_status&dictTypeCodeList=allocation_product_type'
      this.dictData = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList?${str}`)
      console.log(this.dictData);
    },

    /**
     * 构建扫码参数
     * @param url
     * @param data
     * @param fnName
     */
    buildScanPageData(url, data, fnName) {
      this.goPage(url, {terminal: data}, fnName)
    },

    /**
     * 跳转页面
     */
    goPage(url, data, fnName) {
      console.log(fnName);
      Taro.navigateTo({
        url,
        success: res => {
          res.eventChannel.emit(fnName, data)
        }
      })
    },

    /**
     * 类型切换
     * @param value
     */
    checkTab(value) {
      if(!this.openRequest) return
      this.tabsValue = value
      this.beforeSearch()
    },

    /**
     * 查询前置
     */
    beforeSearch(params) {

      this.listData = []
      this.pagination.pageNumber = 1
      if(params) {
        this.searchParams = {...this.searchParams, ...params}
        console.log(this.searchParams);
        this.modalShow = false
      }
      this.getData()
    },

    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData() {
      if(!this.openRequest) return
      this.openRequest = false;
      Taro.showLoading({title: '加载中...'})
      const params = {
        ...this.pagination,
        ...this.searchParams,
      }
      if(this.tabsValue === '1') {
        params.outTerminalCode = Taro.getStorageSync("terminalVoItem").terminalCode
      }if(this.tabsValue === '2') {
        params.inTerminalCode = Taro.getStorageSync("terminalVoItem").terminalCode
      }
      const res = await request.post("/crm-octm/v1/octm/product/allocation/findByConditions", params)

      res.records.forEach(item => {
        if(this.tabsValue === '1') {
          item.allocationTypeName =  this.dictData['allocation_product_type'].find(i => i.dictCode === item.allocationType).dictValue
        }
        item.approveStatusName = this.dictData['allocation_approve_status'].find(i => i.dictCode === item.approveStatus).dictValue
      })
      this.listData = [...this.listData, ...res.records]
      this.pagination.totalPage = res.pages
      console.log(this.listData);
      Taro.hideLoading()
      this.openRequest = true;
    },

    /**
     * 下拉
     */
    listScroll() {
      const {pageNumber, totalPage} = this.pagination
      if (pageNumber < totalPage) {
        this.pagination.pageNumber = this.pagination.pageNumber + 1
        this.getData()
      }
    },

    /**
     * 追回出库单
     * @param data
     */
    recoverData(data) {
      Taro.showModal({
        title: '确认追回',
        content: '确认追回该出库单?',
        success: async res => {
          if(res.confirm) {
            Taro.showLoading({title: "追回中..."})
            await request.get(`/crm-octm/v1/octm/product/allocation/recovery?allocationCode=${data.allocationCode}`)
            this.beforeSearch()
            Taro.hideLoading()
          }
        }
      })
    }
  }
}
</script>

<style scoped>

</style>
