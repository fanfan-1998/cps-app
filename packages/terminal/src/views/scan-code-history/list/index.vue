<template>
  <bm-layout
    title="扫码记录"
    :header="true"
  >
    <div class="scan-code-history">
      <div class="search-content">
        <div class="search-row">

          <div class="search-row-left">
            <picker mode="date" @change="onDateChange">
              <div class="search-row-left">
                <span>{{ searchParams.yearMonthStartTime || '请选择日期' }}</span>
                <i v-if="!searchParams.yearMonthStartTime" class="iconfont bm-down"></i>
              </div>
            </picker>
            <i v-if="searchParams.yearMonthStartTime" @click="onCloseDate" class="iconfont bm-close-circle"></i>
          </div>
          <div class="search-row-input">
            <input v-model="searchParams.keyword" placeholder="请输入产品串码或产品名称" type="text">
            <div @click="beforeSearch()">
              <i class="iconfont bm-search"></i>
              <!-- <span>查询</span> -->
            </div>
          </div>
          <div class="" @click="modalShow = true">
            <i class="iconfont bm-screen"></i>
            <span>筛选</span>
          </div>
        </div>

      </div>
      <scroll-view :scroll-y="true"
                   scroll-with-animation
                   @scroll="listScroll"
                   style="height: 77vh;
                   margin-top: 10px;"
                   :scroll-top="0"
                   :lower-threshold="50"
                   :upper-threshold="50"
      >
        <div class="page-center">
          <div class="page-center-card" v-for="(i,index) in listData" :key="index">
            <p class="card-title">{{ i.productName }}</p>
            <p class="value">{{ i.productCode }}</p>

            <p class="page-center-row"><span class="label"> 录入类型</span><span
              class="value">{{ i.enterType === '1' ? '手动' : '自动' }}</span></p>
            <!--          <p class="page-center-row"><span class="label">分利类型</span><span class="value">红包</span></p>-->
            <p class="page-center-row"><span class="label">分利额度</span><span class="value">{{ i.profitAmount }}</span>
            </p>
            <div class="card-bottom">
              <p><span class="label">所属协议</span><span class="value">{{ i.templateName }}</span></p>
              <p><span class="label">分利政策</span><span class="value">扫码政策</span></p>
              <p><span class="label">产品串码</span><span class="value">{{ i.barcode }}</span></p>
              <p><span class="label">扫码时间</span><span class="value">{{ i.createTime }}</span></p>
            </div>
          </div>
        </div>
      </scroll-view>

    </div>

    <modal :show="modalShow" @confirm="beforeSearch"></modal>
  </bm-layout>
</template>

<script>
import request from "../../../utils/request";
import modal from "../components/modal"
import './index.scss'

export default {
  name: "index",
  components: {
    modal,
  },
  data() {
    return {
      listData: [],
      pagination: {
        pageNumber: 1,
        pageSize: 10,
        totalPage: 0
      },
      searchParams: {
        keyword: '',
        yearMonthStartTime: '',
        scanAction: 'terminal_in_store'
      },
      modalShow: false
    }
  },
  created() {
    this.getData()
  },
  methods: {

    beforeSearch(params) {
      this.listData = []
      if (params) {
        this.searchParams = {...this.searchParams, ...params}
        this.modalShow = false
      }
      this.pagination.pageNumber = 1
      this.getData()
    },

    /**
     * 日期 - 清除
     */
    onCloseDate() {
      this.searchParams.yearMonthStartTime = ''
      this.getData()
    },
    /**
     * 日期 - 选择
     * @param e
     */
    onDateChange(e) {
      console.log(e);
      this.searchParams.yearMonthStartTime = e.detail.value
      this.getData()
    },

    /**
     * 数据 - 获取
     * @returns {Promise<void>}
     */
    async getData() {
      const res = await request.get("/crm-octm/v1/app/scanner/scanCodeRecord/findByConditions", {
        ...this.pagination,
        ...this.searchParams
      })
      console.log(res);
      this.listData = [...this.listData, ...res.records]
      this.pagination.totalPage = res.pages
      console.log(this.listData);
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
  }
}
</script>

<style scoped>

</style>
