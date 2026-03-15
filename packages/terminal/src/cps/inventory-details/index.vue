<template>
  <bm-layout
    title="库存详情"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <div class="redeem-prizes-record">
      <!-- <div class="search-box">
        <input type="text" v-model="keyword"  @confirm="resetPagination" placeholder="请输入产品串码或产品名称">
        <div class="search-button" @click="resetPagination">
          <bm-icon type="at-icon-search" />
          <span>查询</span>
        </div>
      </div> -->

      <div class="page-content">
        <scroll-view     :scroll-y="true"
                         @scrolltolower="onScroll"
                         scroll-with-animation
                         style="height: 80vh"
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50">
          <div class="item-data-box" v-for="(i, index) in listData" :key="index">
            <div>
              <div><span class="fzbig">{{ i.productName }}</span></div>
              <div> <span class="code">{{ i.productCode }}</span></div>
              <div class="row"><span class="title">规格</span><span class="value">{{ i.specification || "" }}</span></div>
              <div class="row"><span class="title">批次号</span><span class="value">{{ i.batchNo || "" }}</span></div>
              <div class="row"><span class="title">调整数量</span><span class="value">{{ i.number }}</span></div>
            </div>
          </div>
        </scroll-view>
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
      keyword: "",// 查询参数
      listData: [], // 列表数据
      pagination: {
        page: 1,
        size: 5,
        totalPage: 0,
      }, // 分页
      requestUrl: '/crm-octm/v1/scanner/productStock/findByOperateId'
    }
  },
   async onLoad(options) {
      console.log(options);
      if (options) {
        this.pagination = {
          ...this.pagination,
          id: options.id ||''
        }
      }

  },

  onShow(){
    this.resetPagination()
  },
  methods: {
    /**
     * 补货
     */

    /**
     * 下拉到底
     */
    onScroll() {
      // this.pagination.page = this.pagination.page + 1
      // this.getListData()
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
      const res = await request.get(this.requestUrl + '?operateId='+ this.pagination.id)
      console.log(res);
      // this.pagination.totalPage = res.pages
      this.listData = [ ...this.listData,...res]
    },
  }
}
</script>

<style scoped>

</style>
