<script>
import './index.scss'
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import modal from "@/components/search-form-modal/index.vue";
import {getImageBaseUrl} from "util/config";

export default {
  name: 'DeliveryStore',
  components: {modal},
  data() {
    return {
      imgBaseUrl: getImageBaseUrl(),
      terminalInfo: {},
      personalSalesStat: {}, // 个人销售信息
      terminalSalesStat: {}, // 终端销售信息

      // 商品销售列表查询条件
      searchParamsInfo: {
        startDate: '',
        endDate: '',
        orderTimeStr: "",

        page: 1,
        size: 5,
        totalPage: 0
      },

      // 默认查询条件
      defaultParams: {
        sortType: "SALES_AMOUNT_DESC",
        sortTypeName: "销售金额降序",
      },

      modalShow: false,

      // 查询配置项
      searchFormOptions: [
        {
          title: "商品名称",
          field: "productName",
          type: "input",
        },
        {
          title: "商品编码",
          field: "productCode",
          type: "input",
        },
        {
          title: "商品价格",
          field: "price",
          type: "input",
        },
        {
          title: "下单时间",
          type: "dateRange",
          field: "startDate",
          field2: "endDate",
          quickField: "orderTimeStr",
          quickOptions: [{
            label: "今天",
            value: "today",
          }, {
            label: "最近7天",
            value: "sevenDays",
          }, {
            label: "本月",
            value: "month",
          }],
        }, {
          title: "排序方式",
          type: "select",
          field: "sortType",
          rangeKey: "dictValue",
          range: [
            {
              dictCode: "SALES_AMOUNT_ASC",
              dictValue: "销售金额升序",
            }, {
              dictCode: "SALES_AMOUNT_DESC",
              dictValue: "销售金额降序",
            }, {
              dictCode: "SALES_QUANTITY_ASC",
              dictValue: "销售数量升序",
            }, {
              dictCode: "SALES_QUANTITY_DESC",
              dictValue: "销售数量降序",
            },
          ]
        },
      ], // 查询表单配置项

      productList: []
    }
  },
  async created() {
    this.terminalInfo = wx.getStorageSync('terminalVoItem')
    this.initSearchTime()
    await this.beforeSearch(this.defaultParams)
  },
  methods: {

    /**
     * 设置默认查询条件
     */
    initSearchTime() {
      const D = new Date();
      const year = D.getFullYear();
      const month = D.getMonth() + 1 < 10 ? '0' + (D.getMonth() + 1) : D.getMonth() + 1 ;
      const d = D.getDate() < 10 ? '0' + D.getDate() : D.getDate();
      this.defaultParams.startDate = year + '-' + month + '-' + '01';
      this.defaultParams.endDate = year + '-' + month + '-' + d;
    },

    /**
     * 获取销售统计信息
     */
    async getSalesStatistics() {
      const params = {
        "terminalCode": this.terminalInfo.terminalCode,
        ...this.searchParamsInfo,
        startDate: this.formatDate(this.searchParamsInfo.startDate, 'start'),
        endDate: this.formatDate(this.searchParamsInfo.endDate, 'endDate'),
      }
      if (params.startDate || params.endDate) {
        params.orderTimeStr = "custom";
      }
      Taro.showLoading({title: '加载中...'})
      const res = await request.post("/crm-octm/v1/api/octm/app/sales/report", params)
      this.personalSalesStat = res.personalSalesStat || {}
      this.terminalSalesStat = res.terminalSalesStat || {}
      Taro.hideLoading()
    },

    /**
     * 获取销售商品信息
     */
    async getSalesStatisticsByProduct() {
      const params = {
        "terminalCode": this.terminalInfo.terminalCode,
        ...this.searchParamsInfo,
        startDate: this.formatDate(this.searchParamsInfo.startDate, 'start'),
        endDate: this.formatDate(this.searchParamsInfo.endDate, 'endDate'),
      }
      if (params.startDate || params.endDate) {
        params.orderTimeStr = "custom";
      }
      Taro.showLoading({title: '加载中...'})
      const paramsStr = `?page=${this.searchParamsInfo.page}&size=${this.searchParamsInfo.size}`
      const res = await request.post(`/crm-octm/v1/api/octm/app/sales/reportDetail${paramsStr}`, params)
      this.productList = [...this.productList, ...res.records]
      this.searchParamsInfo.totalPage = res.pages
      Taro.hideLoading()
    },

    /**
     * 格式化时间
     * @param date
     * @param type
     * @returns {string}
     */
    formatDate(date, type) {
      if (!date) return ""
      return `${date} ${type === 'start' ? '00:00:00' : '23:59:59'}`
    },

    /**
     * 统计数据的时间选择
     * @param e
     * @param field
     */
    onDateChange(e, field) {
      this.searchParamsStatistics[field] = e.detail.value
      this.getSalesStatistics()
    },

    /**
     * 清除统计数据的时间选择
     * @param field
     */
    onCloseDate(field) {
      this.searchParamsInfo[field] = ''
      this.getSalesStatistics()
    },

    /**
     * 显示搜索框
     */
    showSearchModal() {
      this.modalShow = true
    },

    /**
     * 查询
     * @param params
     */
    async beforeSearch(params) {
      this.productList = [];
      this.searchParamsInfo.page = 1;
      if (params) {
        this.searchParamsInfo = {...this.searchParamsInfo, ...params};
      }
      this.modalShow = false;
      Taro.showLoading({title: '加载中...'})
      await this.getSalesStatistics()
      await this.getSalesStatisticsByProduct()
      Taro.hideLoading()
    },

    /**
     * 下拉到底部
     */
    scrolltolower() {
      const {totalPage, page} = this.searchParamsInfo
      if (totalPage > page) {
        this.searchParamsInfo.page = this.searchParamsInfo.page + 1
        this.getSalesStatisticsByProduct()
      }
    },
  }
}
</script>

<template>
  <bm-layout
    title="销售报表"
    :header="true"
  >
    <div class="delivery-store-page">
      <div class="card">
        <div class="item-row">
          <span class="label">终端名称 :</span><span
            class="value"
          >{{ terminalInfo.terminalName }}</span>
        </div>
        <div class="item-row">
          <span class="label">终端编码 :</span><span
            class="value"
          >{{ terminalInfo.terminalCode }}</span>
        </div>
      </div>
      <div class="card">
        <!--        <div class="item-row">-->
        <!--          <div class="label">时间:</div>-->
        <!--          <div class="scan-code_form_date">-->
        <!--            <div class="date-box">-->
        <!--              <picker mode="date" :end="searchParamsStatistics.endDate"-->
        <!--                      @change="e => onDateChange(e, 'startDate')">-->
        <!--                <div>-->
        <!--                  <span>{{ searchParamsStatistics.startDate || '请选择' }}</span>-->
        <!--                  <i v-if="!searchParamsStatistics.startDate" class="iconfont bm-down"></i>-->
        <!--                </div>-->
        <!--              </picker>-->
        <!--              <i v-if="searchParamsStatistics.startDate"-->
        <!--                 @click="onCloseDate('startDate')" class="iconfont bm-close-circle"></i>-->
        <!--            </div>-->
        <!--            <span>至</span>-->
        <!--            <div class="date-box">-->
        <!--              <picker mode="date" :start="searchParamsStatistics.startDate"-->
        <!--                      @change="e => onDateChange(e, 'endDate')">-->
        <!--                <div>-->
        <!--                  <span>{{ searchParamsStatistics.endDate || '请选择' }}</span>-->
        <!--                  <i v-if="!searchParamsStatistics.endDate" class="iconfont bm-down"></i>-->
        <!--                </div>-->
        <!--              </picker>-->
        <!--              <i v-if="searchParamsStatistics.endDate"-->
        <!--                 @click="onCloseDate('endDate')" class="iconfont bm-close-circle"></i>-->
        <!--            </div>-->
        <!--          </div>-->
        <!--        </div>-->
        <div class="item-row between title">
          <span>终端销售信息</span>
        </div>

        <div class="item-row">
          <div class="statistics-info">
            <span class="label">总销售数量</span>
            <span class="value">{{ terminalSalesStat.totalSalesQuantity || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总销售金额(元)</span>
            <span class="value">{{ terminalSalesStat.totalSalesAmount || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总赠送数量</span>
            <span class="value">{{ terminalSalesStat.totalGiftQuantity || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总积分兑换数量</span>
            <span class="value">{{ terminalSalesStat.totalPointExchangeQuantity || 0 }}</span>
          </div>
        </div>

        <div
          class="item-row between title"
          style="margin-top: 10px"
        >
          <span>个人销售信息</span>
        </div>
        <div class="item-row">
          <div class="statistics-info">
            <span class="label">总销售数量</span>
            <span class="value">{{ personalSalesStat.totalSalesQuantity || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总销售金额(元)</span>
            <span class="value">{{ personalSalesStat.totalSalesAmount || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总赠送数量</span>
            <span class="value">{{ personalSalesStat.totalGiftQuantity || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总积分兑换数量</span>
            <span class="value">{{ personalSalesStat.totalPointExchangeQuantity || 0 }}</span>
          </div>
        </div>
      </div>

      <div class="card last">
        <div class="item-row between title">
          <span>终端销售总览</span>
          <!--          <i class="icon iconfont bm-screen" style="font-size: 36rpx;width: 200rpx;text-align: right"></i>-->
        </div>
        <div class="product-list">
          <scroll-view
            :scroll-y="true"
            scroll-with-animation
            :scroll-top="0"
            :lower-threshold="50"
            :upper-threshold="50"
            @scrolltolower="scrolltolower"
          >
            <template
              v-if="productList && productList.length"
            >
              <div
                v-for="(i, index) in productList"
                :key="index"
                class="product-box"
              >
                <div class="product_row">
                  <div class="weight">
                    {{ i.productName }}
                  </div>
                  <div>{{ i.productCode }}</div>
                </div>
                <div class="product_row">
                  <div class="item-info">
                    {{ i.spec }}
                  </div>
                  <div>零售价：{{ i.retailPrice }}</div>
                </div>
                <div class="product_info2">
                  <img
                    :src="imgBaseUrl + i.picUrl + '.id'"
                    :alt="i.productName"
                  >
                  <div class="product_info2_right">
                    <div>销售金额(元): {{ i.salesAmount }}</div>
                    <div>销售数量: {{ i.salesQuantity }}</div>
                    <div>赠送数量: {{ i.giftQuantity }}</div>
                    <div>积分兑换数量:{{ i.pointExchangeQuantity }}</div>
                  </div>
                </div>
              </div>
            </template>

            <div v-else class="not-data">
              <img
                src="../../../assets/images/not-form-data.png"
                alt=""
              >
              <span>暂无数据</span>
            </div>
          </scroll-view>
        </div>
      </div>

      <div
        class="float-button"
        @click="showSearchModal"
      >
        筛
      </div>
      <modal
        :show.sync="modalShow"
        :default-params="defaultParams"
        :options="searchFormOptions"
        @confirm="beforeSearch"
      />
    </div>
  </bm-layout>
</template>

