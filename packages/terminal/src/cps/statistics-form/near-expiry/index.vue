<script>
import './index.scss'
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import modal from "@/components/search-form-modal/index.vue";
import {getImageBaseUrl} from "util/config";

export default {
  name: 'near-expiry',
  components: {modal},
  data() {
    return {
      imgBaseUrl: getImageBaseUrl(),
      terminalInfo: {},

      totalInfo:{
      },

      // 商品销售列表查询条件
      searchParamsInfo: {
        productName: '',
        productCode: '',
        batchNo: "",
        retailPrice: "",

        page: 1,
        size: 5,
        totalPage: 0
      },

      defaultParams:{
        productName: '',
        productCode: '',
        batchNo: "",
        retailPrice: "",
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
          title: "批次号",
          field: "batchNo",
          type: "input",
        },
        {
          title: "商品价格",
          field: "retailPrice",
          type: "input",
        },

      ], // 查询表单配置项

      productList: [{},{}]
    }
  },
  async created() {
    this.terminalInfo = wx.getStorageSync('terminalVoItem');
    await this.getSalesStatistics()
    await this.beforeSearch()
  },
  methods: {


    /**
     * 获取汇总信息
     */
    async getSalesStatistics() {
      Taro.showLoading({title: '加载中...'});
      const res = await request.get("/crm-octm/v1/scanner/productStock/mini/findNearExpiryTotal", {
        "terminalCode": this.terminalInfo.terminalCode,
      });
      console.log('vime-汇总信息：',res);
      this.totalInfo = res||{};
      Taro.hideLoading()
    },

    /**
     * 获取汇总信息明细
     */
    async getSalesStatisticsByProduct() {
      const params = {
        "terminalCode": this.terminalInfo.terminalCode,

        ...this.searchParamsInfo,
      }
      Taro.showLoading({title: '加载中...'});
      const res = await request.get(`/crm-octm/v1/scanner/productStock/mini/findNearExpiryDetail`, params);
      console.log('vime-辉总明细：',res)
      this.productList = [...this.productList, ...res.records];
      this.searchParamsInfo.totalPage = res.pages;
      Taro.hideLoading()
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
  <bm-layout title="近效期报表" :header="true">
    <div class="delivery-store-page">
      <div class="card">
        <div class="item-row"><span class="label">终端名称 :</span><span
          class="value">{{ terminalInfo.terminalName }}</span></div>
        <div class="item-row"><span class="label">终端编码 :</span><span
          class="value">{{ terminalInfo.terminalCode }}</span></div>
      </div>
      <div class="card">

        <div class="item-row flex_evenly">
          <div class="statistics-info">
            <span class="label">总库存数量</span>
            <span class="value">{{ totalInfo.currentNumber || 0 }}</span>
          </div>
          <div class="statistics-info">
            <span class="label">总近效期数量</span>
            <span class="value">{{ totalInfo.nearExpiryNumber || 0 }}</span>
          </div>
        </div>

      </div>

      <div class="card last">
        <div class="item-row between title">
          <span>近效期详情</span>
          <!--          <i class="icon iconfont bm-screen" style="font-size: 36rpx;width: 200rpx;text-align: right"></i>-->
        </div>
        <div class="product-list">
          <scroll-view :scroll-y="true"
                       @scrolltolower="scrolltolower"
                       scroll-with-animation
                       :scroll-top="0"
                       :lower-threshold="50"
                       :upper-threshold="50"
          >
            <div class="product-box" v-for="(i, index) in productList" :key="index">
              <div class="product_row">
                <div class="weight">{{ i.productName }}</div>
                <!--<div>{{ i.productCode }}</div>-->
              </div>
              <div class="product_row">
                <div class="item-info">{{ i.productCode }}</div>
                <div>{{ i.materialVo?.specification }}</div>
              </div>
              <div class="product_info2">
                <img
                  :src="imgBaseUrl + i.materialVo?.picUrl + '.id'"
                  :alt="i.productName">
                <div class="product_info2_right">
                  <div>批次号: {{ i.batchNo }}</div>
                  <div>库存数量: {{ i.currentNumber }}</div>
                </div>
              </div>

              <view class="is_expiry_flag" v-if="i.nearExpiryFlag==='已过期'">
                <view class="is_expiry_txt">{{i.nearExpiryFlag}}</view>
              </view>

            </div>
          </scroll-view>
        </div>

      </div>

      <div class="float-button" @click="showSearchModal">筛</div>
      <modal :show.sync="modalShow" :options="searchFormOptions" :default-params="defaultParams"
             @confirm="beforeSearch"></modal>
    </div>
  </bm-layout>
</template>

