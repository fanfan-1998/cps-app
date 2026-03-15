<template>
  <bm-layout title="选择供货商" :header="true" style="height: 100vh">
    <div class="supplier-page">
      <!-- <searchInput @confirm="confirmInputSearch" placeholder="请输入供货商名称"></searchInput> -->
      <div class="list-container">
        <div class="list-content">
          <scroll-view :scroll-y="true" style="height: 100%" @scrolltolower="scrollToLower">
            <div class="list-item" v-for="(i, key) in listData" :key="key" @click="checkData(i)">
              <div class="item-left">
                <div class="left_title">{{ i.customer ? i.customer.customerName : '' }}</div>
                <p class="left_address">{{ i.customer ? i.customer.customerCode : '' }}</p>
                <p class="left_phone">{{ i.phone }}</p>
              </div>
              <div class="item-right">
                <radio :checked="i.customerCode === checkedData.customerCode" color="#facd68"/>
              </div>
            </div>
          </scroll-view>
          <div class="placeholder" v-if="listData.length === 0">
            <img src="../../assets/images/not-supplier.png" alt="">
            <span>暂无数据</span>
          </div>
        </div>
      </div>
      <div class="button_content">
        <div @click="goPage" class="button-sxg">确认</div>
      </div>
    </div>
  </bm-layout>

</template>

<script>
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import searchInput from "../../components/search-input";
import "./index.scss"

export default {
  name: "index",
  components: {
    searchInput
  },
  data() {
    return {
      orderType: "", // 1： 向经销商请货  free：赠品要货  salesReturn: 向经销商退货
      listData: [], // 列表数据
      checkedData: {}, // 选中数据
      searchParams: { // 查询条件
        page: 1,
        size: 5,
        keyword: '',
        code: Taro.getStorageSync("terminalVoItem").terminalCode
      },
      sourceType:'',// 向经销商订单
    }
  },
  mounted() {

  },
  onLoad(options) {
    console.log(options);
    this.orderType = options.orderType;
    this.sourceType = options.sourceType;
  },
  onShow() {
    this.getList();
  },
  methods: {

    /**
     * 选中数据
     * @param val 点击的数据
     */
    checkData(val) {
      this.checkedData = val
    },

    /**
     * 查询
     */
    async getList() {
      Taro.showLoading({title: "加载中...."})
      console.log(this.orderType);
      const url = "/crm-mdm/v1/terminal/terminalSupply/findByTerminalCode"
      const res = await request.get(url, this.searchParams)
      if (this.orderType === "free") { // 统一两个接口的数据结构
        res.forEach(item => {
          item.customer = {
            customerCode: item.salesCompanyCode,
            customerName: item.salesCompanyName,
          }
          item.phone = item.telephone
        })
      }else{
        res.forEach(item => {
          item.customer = {
            customerCode: item.customerCode,
            customerName: item.customerName,
          }
        })
      }
      console.log(res);
      this.listData = res
      Taro.hideLoading()
    },

    /**
     * 下拉到底部
     * @param val
     */
    scrollToLower(val) {

    },

    /**
     * 重置分页信息
     */
    resetPagination() {
      this.searchParams.page = 1
      this.getList()
    },

    /**
     * 输入框 确认 查询
     * @param e 输入框
     */
    confirmInputSearch(e) {
      this.searchParams.keyword = e.detail.value;
      this.resetPagination()
    },

    goPage() {
      if(JSON.stringify(this.checkedData) === '{}') {
        Taro.showToast({title: "请选择经销商", icon: "none"})
        return
      }
      if (this.orderType === "salesReturn") {
        // 向经销商退货
        Taro.navigateTo({
          url: `/views/scan-code/index?type=${this.orderType}&sourceType=${this.sourceType}`,
          success: res => {
            res.eventChannel.emit("getDataSalesReturn", {
              type: "dealer",
              data: this.checkedData,
            })
          }
        })
      }else{
        Taro.navigateTo({
          url: '/cps/select-goods/index?orderType=' + this.orderType,
          success: res => {
            res.eventChannel.emit("getSupplier", this.checkedData)
          }
        })
      }
    }
  }
}
</script>

