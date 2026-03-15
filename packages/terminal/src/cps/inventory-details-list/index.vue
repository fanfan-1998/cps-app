<template>
  <bm-layout
    title="库存明细列表"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <div class="redeem-prizes-record">
      <div class="search-box">
        <input type="text" v-model="batchNo"  @confirm="resetPagination" placeholder="请输入批次码">
        <div class="search-button" @click="resetPagination">
          <bm-icon type="at-icon-search" />
          <span>查询</span>
        </div>
      </div>

      <div class="page-content">
        <scroll-view :scroll-y="true"
                         @scrolltolower="onScroll"
                         scroll-with-animation
                         style="height: 79vh"
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50"
                         v-if="listData && listData.length"
                         >
          <div class="item-data-box" v-for="(i, index) in listData" :key="index">
            <div><span class="fzbig">{{ i.productName }}</span></div>
            <div> <span class="code">{{ i.productCode }}</span></div>
            <div class="row"><span class="title">规格</span><span class="value">{{ (i.materialVo || {}).specification }}</span></div>
            <div class="row"><span class="title">统一零售价</span><span class="value">{{ (i.materialVo || {}).retailPrice }}</span></div>
            <div class="row"><span class="title">批次码</span><span class="value">{{ i.batchNo || "" }}</span></div>
            <!-- <div class="row"><span class="title">历史累计入库数量</span><span class="value">{{ i.inNumber || "" }}</span></div>
            <div class="row"><span class="title">历史累计出库数量</span><span class="value">{{ i.outNumber || "" }}</span></div> -->
            <div class="row"><span class="title">可用数量</span><span class="value">{{ i.currentNumber || 0 }}</span></div>
            <div class="row"><span class="title">占用数量</span><span class="value">{{ i.occupyNumber || 0 }}</span></div>
            <div class="row"><span class="title">总数量</span><span class="value">{{ i.totalNumber || 0}}</span></div>
          </div>
        </scroll-view>
        <div v-else class="placeholder">
            <img src="../../assets/images/not-data.png" alt=""/>
            <span>暂无数据</span>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import './index.scss'
import request from "@/utils/request";
import Taro from "@tarojs/taro";
export default {
  name: "index",
  data() {
    return {
      batchNo: "",// 查询参数
      listData: [], // 列表数据
      pagination: {
        page: 1,
        size: 5,
        totalPage: 0,
      }, // 分页
      requestUrl: '/crm-octm/v1/scanner/productStock/findByConditionsGroupByProductAndBatch',
      terminalCode:"", //终端编码
      productCode:"" // 商品编码
    }
  },

  onLoad(options) {
    this.terminalCode = options ? options.terminalCode : "" //终端编码
    this.productCode = options ? options.productCode : ""  // 商品编码
    this.getListData()
  },

  // onShow(){
  //   this.getListData()
  // },
  methods: {
    /**
     * 补货
     */

    /**
     * 下拉到底
     */
    onScroll() {
      const { page, totalPage } = this.pagination;
      if (page < totalPage) {
        this.pagination.page = this.pagination.page + 1
        this.getListData()
      }

    },

    /**
     * 切换tab
     */
    tabChange(auditState) {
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
      const res = await request.get(this.requestUrl, {
        ...this.pagination,
        batchNo: this.batchNo,
        productCode: this.productCode,
        terminalCode: this.terminalCode
      })
      console.log(res);
      this.pagination.totalPage = res.pages
      this.listData = [ ...this.listData,...res.records]

    },

    /**
     * 获取总数量数据
     */
  }
}
</script>

<style scoped>

</style>
