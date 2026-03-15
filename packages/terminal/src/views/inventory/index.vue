<template>
  <bm-layout
    title="库存列表"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <div class="redeem-prizes-record">
      <div class="search-box">
        <input type="text" v-model="keyword"  @confirm="resetPagination" placeholder="请输入商品价格/名称/编码">
        <div class="search-button" @click="resetPagination">
          <bm-icon type="at-icon-search" />
          <span>查询</span>
        </div>
      </div>

      <div class="page-content">
        <scroll-view     :scroll-y="true"
                         @scrolltolower="onScroll"
                         scroll-with-animation
                         style="height: 73vh"
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50"
                         v-if="listData && listData.length"
                         >
          <div class="item-data-box" v-for="(i, index) in listData" :key="index">
            <div @click="
                goPage(
                  '/cps/inventory-details-list/index?terminalCode=' + i.terminalCode + '&productCode=' + i.productCode)
              "
            >
              <div><span class="fzbig">{{ i.productName }}</span></div>
              <div> <span class="code">{{ i.productCode }}</span></div>
              <div class="row"><span class="title">规格</span><span class="value">{{ (i.materialVo || {}).specification }}</span></div>
              <div class="row"><span class="title">统一零售价</span><span class="value">{{ (i.materialVo || {}).retailPrice }}</span></div>
              <!-- <div class="row"><span class="title">历史累计入库数量</span><span class="value">{{ i.inNumber }}</span></div> -->
<!--              <div class="row"><span class="title">批次码</span><span class="value">{{ i.batchNo  || ""}}</span></div>-->
              <div class="row"><span class="title">可用数量</span><span class="value">{{ i.currentNumber || 0 }}</span></div>
              <div class="row"><span class="title">占用数量</span><span class="value">{{ i.occupyNumber || 0}}</span></div>
              <div class="row"><span class="title">总数量</span><span class="value">{{ i.totalNumber || 0}}</span></div>
            </div>
          </div>
          <view class="nothave-record" v-if="nothave == 2">
              <span class="leftside">-</span>
              <span class="nothave">暂无更多数据</span>
              <span class="rightside">-</span>
          </view>
        </scroll-view>
        <div v-else class="placeholder">
            <img src="../../assets/images/not-data.png" alt=""/>
            <span>暂无数据</span>
        </div>
      </div>
      <div class="page-button-box" @click="goPage('/cps/inventory-flow-details/index')">
        <div  class="button-sxg btn2">库存明细</div>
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
      nothave: 0,
      noaeSet: 0,
      requestUrl: '/crm-octm/v1/scanner/productStock/findByConditions'
    }
  },
  onLoad(options) {
    this.getListData()
  },
  onShow(){
  },
  methods: {
    /**
     * 补货
     */

    /**
     * 下拉到底
     */
    onScroll() {
      if (this.noaeSet != 0) {
        return
      }
      const { page, totalPage} = this.pagination;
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
      this.nothave = 0
      this.pagination.page = 1
      this.getListData()
    },

    goPage(url) {
      Taro.navigateTo({
        // url: `${this.config.path}?details=${JSON.stringify(item)}`,
        url,

      });
    },


    /**
     * 获取列表数据
     */
    async getListData() {
      Taro.showLoading({
        title: "加载中...",
        mask: true,
      });
      this.noaeSet = this.noaeSet + 1
      const {totalPage, page} = this.pagination
      if(totalPage && totalPage < page ) {
        return
      }
      const res = await request.get(this.requestUrl, {
        ...this.pagination,
        keyword: this.keyword,
        terminalCode: Taro.getStorageSync('terminalVoItem').terminalCode
      })
      if (this.pagination.page === 1) {
        this.listData = []
      }
      Taro.hideLoading();

      this.noaeSet= 0
      this.pagination.totalPage = res.pages
      // this.listData = [ ...this.listData,...res.records]
      this.listData = [ ...this.listData,...res.records]
      if (this.listData.length == res.total) {
        this.nothave = 2
      }

    },

    /**
     * 获取总数量数据
     */
  }
}
</script>

<style scoped>

</style>
