<template>
  <bm-layout
    title="盘点列表"
    :header="true"
  >
    <div class="stock-taking-list">
      <div class="search-content">
        <div class="search-row-input">
          <input
            v-model="searchParams.inventoryCheckCode"
            placeholder="请输入盘点单号"
            type="text"
            @confirm="beforeSearch"
          >
          <div @click="beforeSearch">
            <i class="iconfont bm-search" />
            <span>查询</span>
          </div>
        </div>
      </div>
      <div class="tabs">
        <div
          v-for="(i, index) in dictObj.stock_taking_approveStatus"
          :key="index"
          class="tab"
          :class="{ 'active': searchParams.approveStatus === i.dictCode}"
          @click="changeReturnSourceType(i.dictCode)"
        >
          {{ i.dictValue }}
        </div>
      </div>
      <div class="list-container">
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          style="height: 100%;margin-top: 10px;"
          :scroll-top="0"
          :lower-threshold="50"
          :upper-threshold="50"
          @scrolltolower="listScroll"
        >
          <div class="page-center">
            <div
              v-for="(i,index) in listData"
              :key="index"
              class="page-center-card"
              @click="goDetailPage(i)"
            >
              <div class="card-title">
                <div>
                  <span class="toCircle">盘</span><span>{{ i.inventoryCode }}</span>
                </div>
                <div>
                  {{ i.approveStatusName }}
                </div>
              </div>
              <p class="page-center-row">
                <span class="label">终端</span><span class="value">{{ i.terminalName }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">盘点类型</span><span class="value">{{ i.inventoryTypeName }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">盘点人</span><span class="value">{{ i.inventoryPerson }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">盘点时间</span><span class="value">{{ i.inventoryTime }}</span>
              </p>
              <div class="confirm-return">
                <span
                  v-if="['recover', 'temp_save'].includes(i.approveStatus)"
                  class="return-btn"
                  @click.stop="goProductPage(i)"
                >编辑</span>
                <span
                    v-if="['wait_approve'].includes(i.approveStatus)"
                    class="return-btn"
                    @click.stop="recoverData(i)"
                >追回</span>
              </div>
            </div>
          </div>
        </scroll-view>
      </div>
      <div class="page-button">
        <div
          class="button-sxg"
          @click="openModal(true)"
        >
          盘点
        </div>
      </div>
    </div>
    <div
      v-if="showButtonModal"
      class="confirm-modal"
      @click="openModal(false)"
    >
      <div
        class="custom-modal-body"
        style="margin-top: 40vh"
      >
        <template v-for="i in buttons">
          <div
            :key="i.type"
            class="button-sxg"
            @click.stop="goCreatePage(i)"
          >
            {{ i.name }}
          </div>
        </template>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro"
import request from "../../../utils/request";
import "./index.scss"

export default {
  name: "StockTakingList",
  data() {
    return {
      listData: [],
      pagination: {
        pageNumber: 1,
        pageSize: 10,
        totalPage:0
      },
      dictObj: {
        stock_taking_approveStatus: [],
        stock_taking_type: []
      },
      searchParams: {
        approveStatus: '',
        inventoryCheckCode: ''
      },
      modalShow: false,
      // 操作按钮
      showButtonModal: false,
      buttons: [
        {
          name: '库存部分盘点',
          type:'part_check',
          pageUrl: "/views/scan-code/index",
        },{
          name: '库存整体盘点',
          type: 'all_check',
          pageUrl: "/views/scan-code/index",
        }
      ],
      terminal: {}
    }
  },

  async onLoad(option) {
    this.terminal = Taro.getStorageSync("terminalVoItem");
    await this.getDictCode()
    this.dictObj.stock_taking_approveStatus.unshift({
      dictCode: "",
      dictValue: "全部",
    })
    await this.beforeSearch()
  },
  onShow() {

  },
  methods: {

    openModal(show) {
      this.showButtonModal = show;
    },

    goProductPage(data) {
      Taro.navigateTo({
        url: `/cps/stock-taking/product-stock-taking-list/index?inventoryCode=${data.inventoryCode}&id=${data.id}&inventoryType=${data.inventoryType}`,
      })
    },

    /**
     * 跳转扫码页
     * @param button
     */
    goCreatePage(button) {
      Taro.navigateTo({
        url: `${button.pageUrl}?type=${button.type}`,
      })
    },

    /**
     * 类型切换
     * @param value
     */
    changeReturnSourceType(value) {
      this.searchParams.approveStatus = value;
      this.beforeSearch();
    },

    /**
     * 追回出库单
     * @param data
     */
    recoverData(data) {
      Taro.showModal({
        title: '确认追回',
        content: '确认追回该盘点单?',
        success: async res => {
          if(res.confirm) {
            Taro.showLoading({title: "追回中..."})
            await request.get(`/crm-octm/v1/inventoryCheck/inventoryCheck/recovery?allocationCode=${data.inventoryCode}`)
            this.beforeSearch()
            Taro.hideLoading()
          }
        }
      })
    },

    // 数据字典
    async getDictCode(dictFields = ['stock_taking_approveStatus', 'stock_taking_type']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      this.dictObj = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString);
    },

    goDetailPage(data) {
      Taro.navigateTo({
        url: `/cps/stock-taking/list-detail/index?inventoryCode=${data.inventoryCode}&id=${data.id}`,
      })
    },

    beforeSearch() {
      this.listData = []
      this.pagination.pageNumber = 1
      this.getData()
    },


    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData() {

      Taro.showLoading({title: '加载中...'})
      const res = await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck/findByConditions", {
        ...this.pagination,
        ...this.searchParams,
        terminalCode: this.terminal.terminalCode,
      })
      console.log(res.records, this.dictObj);
      res.records.forEach(item => {
        item.approveStatusName = this.dictObj.stock_taking_approveStatus.find(status => status.dictCode === item.approveStatus).dictValue
        item.inventoryTypeName = this.dictObj.stock_taking_type.find(status => status.dictCode === item.inventoryType).dictValue
      })
      if(this.pagination.pageNumber === 1) {
        this.listData = res.records;
      } else {
        this.listData = [...this.listData, ...res.records]
      }
      this.pagination.totalPage = res.pages
      Taro.hideLoading()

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
  }
}
</script>

<style scoped>

</style>
