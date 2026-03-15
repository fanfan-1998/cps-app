<template>
    <bm-layout
      title="扫码详情"
      :header="true"
      :is-bg-color="true"
      :visible="true"

      class-name="index-page"
    >
      <div class="redeem-prizes-record">
        <div class="page-head">
          <span>本次商品销售：{{ totalNormal || 0 }}</span>
          <span>赠品：{{ totalGift || 0 }}</span>
        </div>
        <div class="page-content">
          <scroll-view     :scroll-y="true"
                           @scrolltolower="onScroll"
                           scroll-with-animation
                           style="height: 70vh"
                           :scroll-top="0"
                           :lower-threshold="50"
                           :upper-threshold="50">
                    <div class="order-list" v-for="(item, key, index) in listData" :key="index">
                      <div class="order-item">
                        <div class="order-item-data">
                          <span class="item-data-tetx">产品编码</span>
                          <span class="item-data-code">{{ item.productCode }}</span>
                        </div>
                        <div class="order-item-data">
                          <span class="item-data-tetx">产品名称</span>
                          <span class="item-data-code">{{ item.productName }}</span>
                        </div>
                        <div class="order-item-data">
                          <span class="item-data-tetx">批次号</span>
                          <span class="item-data-code">{{ item.productBatch }}</span>
                        </div>
                        <div class="order-item-data">
                          <span class="item-data-tetx">码类型</span>
                          <span class="item-data-code">{{ item.codeTypeName }}</span>
                        </div>
                        <div class="order-item-data">
                          <span class="item-data-tetx">码信息</span>
                          <span class="item-data-code">{{ item.barcode }}</span>
                        </div>

                      </div>
                      <div class="order-gift" v-if="item.giftFlag == '1'">
                        <span>赠品</span>
                      </div>
                    </div>
          </scroll-view>
        </div>
        <div class="page-button-box">
          <div  class="button-sxg btn2" @click="goPage">返回首页</div>
        </div>
      </div>
    </bm-layout>
  </template>

  <script>
  import './index.scss'
  import request from "../../../../utils/request";
  import Taro from "@tarojs/taro";
  export default {
    name: "index",
    data() {
      return {
        listData: [], // 列表数据
        totalGift:'',// 赠品
        totalNormal:'',// 本次商品销售
        pagination: {
        page: 1,
        size: 5,
        totalPage: 0
        }, // 分页
      }
    },
    created(){
      // this.getListData()
      // this.resetPagination()
      // this.getCountAllData()
      const scanCodeInfo = wx.getStorageSync('scanCodeInfo')
      this.listData = scanCodeInfo.data || ""
      this.totalGift = scanCodeInfo.totalGift || ""
      this.totalNormal = scanCodeInfo.totalNormal || ""
    },
    methods: {

      goPage() {
        Taro.switchTab({
          url: "/pages/index/index",
        });
      },

      /**
       * 下拉到底
       */
      onScroll() {
        this.pagination.page = this.pagination.page + 1
        this.getListData()
      },

      /**
       * 切换tab
       */
      tabChange(auditState) {
        this.searchParams.auditState = auditState
        this.resetPagination()
      },

      /**
       * 重置分页
       */
      resetPagination() {
        this.pagination.page = 1
        this.listData = []
        this.getListData()
      },

      /**
       * 获取列表数据
       */
      async getListData() {
        const {totalPage, page} = this.pagination
        if(totalPage && totalPage < page ) {
          return
        }
        const res = await request.get('/crm-cps-mobile/v1/gift/rewardGiftCashDetail/findByConditionsExt', {
          ...this.searchParams,
          ...this.pagination,
          executorCode: Taro.getStorageSync('terminalVoItem').terminalCode
        })
        this.pagination.totalPage = res.pages
        this.listData = [...res.records, ...this.listData]
      },
    }
  }
  </script>

  <style scoped>

  </style>
