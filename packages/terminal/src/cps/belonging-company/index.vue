<template>
  <bm-layout title="选择所属公司" :header="true">
    <div class="supplier-page">
      <!-- <searchInput @confirm="confirmInputSearch" placeholder="请输入公司名称"></searchInput> -->
      <div class="list-container">
        <div class="list-content">
          <scroll-view :scroll-y="true" style="height: 100%" @scrolltolower="scrollToLower">
            <div class="list-item" v-for="(i, key) in listData" :key="key" @click="checkData(i)">
              <div class="item-left">
                <div class="left_title">{{ i.customer ? i.customer.saleCompanyName : '' }}</div>
                <p class="left_address">{{ i.customer ? i.customer.saleCompany : '' }}</p>
                <p class="left_phone">{{ i.phone }}</p>
              </div>
              <div class="item-right">
                <radio :checked="i.id === checkedData.id" color="#facd68"/>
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
      orderType: "", // 1： 向经销商请货  free：赠品要货
      listData: [], // 列表数据
      checkedData: {}, // 选中数据
      searchParams: { // 查询条件
        page: 1,
        size: 5,
        // keyword: '',
        salesCompanyName:'',
        terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode
      }
    }
  },
  mounted() {

  },
  onLoad(options) {
    console.log(options);
    this.orderType = options.orderType;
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
      const url = "/crm-mdm/v1/terminal/terminal/findDetailByTerminalCode"
      const res = await request.get(url, this.searchParams)
      if (this.orderType === "free") { // 统一两个接口的数据结构
        res.supplys.forEach(item => {
          item.customer = {
            saleCompany: item.saleCompany, //所属公司编码
            saleCompanyName: item.saleCompanyName, //所属公司名称
            dealer:item.terminalCode, //经销商编码
            dealerCode:item.terminalCode, //经销商编码
            dealerName:item.dealerName, //经销商编码
            performanceSystem:item.performanceSystem, // 履约系统
          }
          item.phone = item.telephone
        })
      }

      console.log(res.supplys);
      this.listData = res.supplys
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
      this.searchParams.salesCompanyName = e.detail.value;
      this.resetPagination()
    },

   async goPage() {
      // 查履约系统
      let searchParams = {
        ...this.searchParams,
        salesCompanyCode:this.checkedData.saleCompany || ""
      }
      const url = "/crm-mdm/v1/salesCompany/salesCompany/findByDto"
      const res = await request.get(url, searchParams)
      this.checkedData.customer ={
        ...this.checkedData.customer,
        performanceSystem: res[0].performanceSystem
      }

      Taro.navigateTo({
        url: '/cps/select-goods/index?orderType=' + this.orderType,
        success: res => {
          res.eventChannel.emit("getSupplier", this.checkedData)
        }
      })
    }
  }
}
</script>

