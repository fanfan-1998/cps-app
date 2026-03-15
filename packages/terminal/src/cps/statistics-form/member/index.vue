<script>
import './index.scss'
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import modal from "@/components/search-form-modal/index.vue";
import {getImageBaseUrl} from "util/config";

export default {
  name: 'delivery-store',
  components: {modal},
  data() {
    return {
      imgBaseUrl: getImageBaseUrl(),
      terminalInfo: {},
      terminalMemberInfo: {}, // 会员信息
      totalMemberCount: 0, // 会员数量
      showOrder: false, // 显示明细

      // 会员列表查询参数
      searchParamsInfo: {
        startDate: '',
        endDate: '',
        orderTimeStr: "",
        page: 1,
        size: 5,
        totalPage: 0
      },
      // 会员列表默认查询参数
      defaultParams: {
        sortType: 'ORDER_AMOUNT_DESC',
        sortTypeName: '下单金额降序',
      },
      modalShow: false,
      // 会员列表查询配置项
      searchFormOptions: [
        {
          title: "会员名称",
          field: "memberName",
          type: "input",
        },
        {
          title: "会员手机号",
          field: "memberPhone",
          type: "input",
        },
        {
          title: "时间",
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
              dictCode: "ORDER_AMOUNT_DESC",
              dictValue: "下单金额降序",
            }, {
              dictCode: "ORDER_AMOUNT_ASC",
              dictValue: "下单金额升序",
            }, {
              dictCode: "AVAILABLE_POINTS_DESC",
              dictValue: "可用积分降序",
            }, {
              dictCode: "AVAILABLE_POINTS_ASC",
              dictValue: "可用积分升序",
            },
          ]
        },
      ],
      // 会员列表
      memberList: [],

      // 订单列表查询配置项
      orderFormSearchOptions: [
        {
          title: "营业员",
          field: "salesmanName",
          type: "input",
        },
        {
          title: "订单编码",
          field: "orderNo",
          type: "input",
        },
        // {
        //   title: "下单时间",
        //   type: "dateRange",
        //   field: "startDate",
        //   field2: "endDate",
        //   quickField: "orderTimeStr",
        //   quickOptions: [{
        //     label: "今天",
        //     value: "today",
        //   }, {
        //     label: "最近7天",
        //     value: "sevenDays",
        //   }, {
        //     label: "本月",
        //     value: "month",
        //   }],
        // }
      ],
      // 订单查询条件
      orderSearchParams: {
        page: 1,
        size: 5,
        totalPage: 0
      },
      // 会员列表默认查询参数
      defaultOrderParams: {
        sortType: 'ORDER_AMOUNT_DESC',
        sortTypeName: '下单金额降序',
      },
      // 订单列表
      orderList: []
    }
  },
  async created() {
    this.terminalInfo = wx.getStorageSync('terminalVoItem')
    this.initSearchTime('searchParamsInfo')
    await this.beforeSearch()
  },
  methods: {

    /**
     * 设置默认查询时间
     */
    initSearchTime(field) {
      const D = new Date();
      const year = D.getFullYear();
      const month = D.getMonth() + 1 < 10 ? '0' + (D.getMonth() + 1) : D.getMonth() + 1;
      const d = D.getDate() < 10 ? '0' + D.getDate() : D.getDate();
      this[field].startDate = year + '-' + month + '-' + '01';
      this[field].endDate = year + '-' + month + '-' + d;
    },

    /**
     * 获取会员统计信息
     */
    async getMemberStatistics() {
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
      const res = await request.post("/crm-octm/v1/api/mall/member/app/getReport", params)
      this.terminalMemberInfo = res.terminalMemberInfo || {}
      this.totalMemberCount = res.totalMemberCount || 0
      Taro.hideLoading()
    },

    /**
     * 获取会员列表
     */
    async getMemberInfoStatistics() {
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
      const res = await request.post(`/crm-octm/v1/api/mall/member/app/getReportDetail${paramsStr}`, params)
      this.memberList = [...this.memberList, ...res.records]
      this.searchParamsInfo.totalPage = res.pages
      Taro.hideLoading()
    },

    /**
     * 获取会员订单
     */
    async getMemberOrder() {
      const params = {
        "terminalCode": this.terminalInfo.terminalCode,
        ...this.orderSearchParams,
        memberPhone: this.memberPhone,
        startDate: this.formatDate(this.searchParamsInfo.startDate, 'start'),
        endDate: this.formatDate(this.searchParamsInfo.endDate, 'endDate'),
      }
      if (params.startDate || params.endDate) {
        params.orderTimeStr = "custom";
      }
      Taro.showLoading({title: '加载中...'})
      const paramsStr = `?page=${this.orderSearchParams.page}&size=${this.orderSearchParams.size}`
      const res = await request.post(`/crm-octm/v1/api/mall/member/app/getMemberOrderDetailList${paramsStr}`, params)
      this.orderList = [...this.orderList, ...res.records]
      this.orderSearchParams.totalPage = res.pages
      this.setOrderShowStatus(true)

      Taro.hideLoading()
    },

    /**
     * 是否显示订单
     * @param status
     */
    setOrderShowStatus(status) {
      this.showOrder = status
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
      this.getMemberStatistics()
    },

    /**
     * 清除统计数据的时间选择
     * @param field
     */
    onCloseDate(field) {
      this.searchParamsStatistics[field] = ''
      this.getMemberStatistics()
    },

    /**
     * 显示搜索框
     */
    showSearchModal() {
      this.modalShow = true
    },

    /**
     * 查询前
     */
    beforeSearch(params) {
      params = this.showOrder ? {
        ...this.defaultOrderParams,
        ...params,
      } : {
        ...this.defaultParams,
        ...params,
      }
      this.showOrder ? this.beforeSearchOrder(params) : this.beforeSearchMember(params)
    },

    /**
     * 查询会员信息前
     */
    async beforeSearchMember(params) {
      this.memberList = [];
      this.searchParamsInfo.page = 1;
      if (params) {
        this.searchParamsInfo = {...this.searchParamsInfo, ...params};
      }
      this.modalShow = false;
      Taro.showLoading({title: '加载中...'})
      await this.getMemberStatistics()
      await this.getMemberInfoStatistics()
      Taro.hideLoading()
    },

    /**
     * 选择当前会员
     */
    selectMember(memberPhone) {
      this.memberPhone = memberPhone
      this.initSearchTime('orderSearchParams')
      this.beforeSearchOrder({...this.defaultOrderParams, ...this.orderSearchParams})
    },

    /**
     * 查询订单信息前
     */
    async beforeSearchOrder(params) {
      console.log(params, 'beforeSearchOrder');
      this.orderList = [];
      this.orderSearchParams.page = 1;
      const initParams = this.$options.data().orderSearchParams;
      if (params) {
        this.orderSearchParams = {...initParams, ...params};
      }
      console.log(this.orderSearchParams, 'beforeSearchOrder');
      this.modalShow = false;
      Taro.showLoading({title: '加载中...'})
      await this.getMemberOrder()
      Taro.hideLoading()
    },

    /**
     * 下拉到底部 - 会员列表
     */
    scrolltolowerByMember() {
      const {totalPage, page} = this.searchParamsInfo
      if (totalPage > page) {
        this.searchParamsInfo.page = this.searchParamsInfo.page + 1
        this.getMemberInfoStatistics()
      }
    },

    /**
     * 下拉到底部 - 订单列表
     */
    scrolltolowerByOrder() {
      const {totalPage, page} = this.orderSearchParams
      if (totalPage > page) {
        this.orderSearchParams.page = this.orderSearchParams.page + 1
        this.getMemberInfoStatistics()
      }
    },

  }
}
</script>

<template>
  <bm-layout title="会员报表" :header="true">
    <div class="delivery-store-page">
      <div class="card">
        <div class="item-row">
          <span class="label">终端名称 :</span>
          <span class="value">{{ terminalInfo.terminalName }}</span>
        </div>
        <div class="item-row">
          <span class="label">终端编码 :</span>
          <span class="value">{{ terminalInfo.terminalCode }}</span>
        </div>
        <div class="item-row">
          <span class="label">会员数量 :</span>
          <span class="value">{{ totalMemberCount }}</span>
        </div>
      </div>
      <div class="card">
        <div class="item-row between title">
          <span>终端会员信息</span>
        </div>

        <div class="item-row">
          <div class="statistics-info">
            <span class="label">总下单金额（元）</span>
            <span class="value">{{ terminalMemberInfo.totalOrderAmount || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">新增会员数量</span>
            <span class="value">{{ terminalMemberInfo.newMemberCount || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">下单会员数量</span>
            <span class="value">{{ terminalMemberInfo.orderMemberCount || 0 }}</span>
          </div>
        </div>
      </div>

      <div class="card last">

<!--终端会员数据-->
        <div>
          <div class="item-row between title">
            <span>终端会员数据</span>
          </div>
          <div class="order-list">
            <scroll-view :scroll-y="true"
                         @scrolltolower="scrolltolowerByMember"
                         scroll-with-animation
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50"
            >
              <div class="order-box" v-for="i in memberList" :key="i.productCode"
                   @click="selectMember(i.memberPhone)">
                <div class="item-row">
                  <span class="label">会员姓名 :</span>
                  <span class="value">{{ i.memberName }} <span
                    style="color:#ff0000;margin-left: 20rpx">{{ i.newMemberFlag ? "( 新 )" : "" }}</span></span>
                </div>
                <div class="item-row">
                  <span class="label">会员手机号 :</span>
                  <span class="value">{{ i.memberPhone }}</span>
                </div>
                <div class="item-row">
                  <span class="label">会员总积分 :</span>
                  <span class="value">{{ i.totalPoints }}</span>
                </div>
                <div class="item-row">
                  <span class="label">会员可用积分 :</span>
                  <span class="value">{{ i.availablePoints }}</span>
                </div>
                <div class="item-row">
                  <span class="label">会员下单金额（元） :</span>
                  <span class="value">{{ i.orderAmount }}</span>
                </div>
              </div>
            </scroll-view>
          </div>
        </div>

<!--        终端会员数据详情 -->
        <div class="info" v-if="showOrder" :class="[showOrder ? 'show' : 'hide']">
          <div class="item-row between title">
            <i @click="setOrderShowStatus(false)" class="icon iconfont bm-left-line"
               style="font-size: 36rpx;width: 200rpx;text-align: left"></i>
            <span>终端会员数据详情</span>
            <i @click="showSearchModal()" class="icon iconfont bm-screen"
               style="font-size: 36rpx;width: 200rpx;text-align: right"></i>
          </div>
          <div class="order-list">
            <scroll-view :scroll-y="true"
                         @scrolltolower="scrolltolowerByOrder"
                         scroll-with-animation
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50"
            >
              <div class="order-box" v-for="i in orderList" :key="i.productCode">
                <div class="item-row">
                  <span class="label">订单编号 :</span>
                  <span class="value">{{ i.orderNo }}</span>
                </div>
                <div class="item-row">
                  <span class="label">会员姓名 :</span>
                  <span class="value">{{ i.memberName }}</span>
                </div>
                <div class="item-row">
                  <span class="label">会员手机号 :</span>
                  <span class="value">{{ i.memberPhone }}</span>
                </div>
                <div class="item-row">
                  <span class="label">订单时间 :</span>
                  <span class="value">{{ i.orderTime }}</span>
                  </div>
                <div class="item-row">
                  <span class="label">整单成交金额(元) :</span>
                  <span class="value">{{ i.orderAmount }}</span>
                </div>
                <div class="item-row">
                  <span class="label">营业员姓名:</span>
                  <span class="value">{{ i.salesmanName }}</span>
                </div>
                <div class="item-row">
                  <span class="label">整单新增积分:</span>
                  <span class="value">{{ i.currentPoints }}</span>
                </div>
                <div class="item-row">
                  <span class="label" style="color:#333;">订单商品</span>
                </div>
                <div class="product-list">
                  <div
                    v-for="product in i.products"
                    :key="product.productCode"
                    class="product-box"
                  >
                    <img
                      :src="imgBaseUrl + product.picUrl + '.id'"
                      :alt="product.productName"
                    >
                    <span>数量: x{{product.number}}</span>
                  </div>
                </div>
                <div class="item-row" v-if="i.gifts && i.gifts.length">
                  <span class="label" style="color:#333333;">订单赠品</span>
                </div>
                <div class="product-list">
                  <div
                    v-for="product in i.gifts"
                    :key="product.productCode"
                    class="product-box"
                  >
                    <img
                      :src="imgBaseUrl + product.picUrl + '.id'"
                      :alt="product.productName"
                    >
                    <span>数量: x{{product.number}}</span>
                  </div>
                </div>
              </div>
            </scroll-view>
          </div>
        </div>
      </div>

      <div class="float-button" v-if="!showOrder" @click="showSearchModal">筛</div>
      <modal :show.sync="modalShow"
             :value="!showOrder ? searchParamsInfo : orderSearchParams"
             :default-params="!showOrder ? defaultParams : defaultOrderParams"
             :options="!showOrder ? searchFormOptions : orderFormSearchOptions"
             @confirm="beforeSearch"></modal>
    </div>

  </bm-layout>
</template>

