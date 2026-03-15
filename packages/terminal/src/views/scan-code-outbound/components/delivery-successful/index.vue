<template>
    <bm-layout title="出库记录" :header="true">
      <div class="container">
        <div class="icon-container">
           <div class="your-truck-icon-url">
            <img src="../../../../assets/images/出库成功.png" class="truck-icon">
           </div>
           <div class="success-text">
            <div class="thisProduct">
              <span class="thisProduct-code">{{ totalNormal }}</span>
              <span class="thisProduct-text">本品</span>
            </div>
            <div class="gift">
              <span class="gift-code">{{ totalGift }}</span>
              <span class="gift-text">赠品</span>
            </div>
           </div>
        </div>
        <div class="quantity-btn">
          <div class="view-result-btn" @click="viewResult">查看本次扫码结果</div>
          <div class="back-home-btn" @click="goBackHome">返回首页</div>
        </div>
      </div>
    </bm-layout>
  </template>
  
  <script>
  import Taro from "@tarojs/taro";
  import request from "../../../../utils/request";
  import "./index.scss";
  export default {
    name: "index",
    data() {
      return {
        scanCodeInfo:{},
        totalGift:'',//赠品数量
        totalNormal:'',//本品数量
        // listData: [{}],
        // pagination: {
        //   pageNumber: 1,
        //   pageSize: 10,
        //   totalPage: 0,
        // },
        // searchParams: {
        //   batchNo: "",
        //   scanAction: "terminal_outbound",
        // },
        // modalShow: false,
      };
    },
    created() {
      const scanCodeInfo = wx.getStorageSync('scanCodeInfo')
      console.log(scanCodeInfo,'555555');
      
      this.totalGift = scanCodeInfo.totalGift
      this.totalNormal = scanCodeInfo.totalNormal
    },
    methods: {
      /**
       * 跳转页面
       */
       viewResult() {
        Taro.navigateTo({
          url:'/views/scan-code-outbound/components/scan-code-details/index',
        });
      },

      // 返回首页
      goBackHome (){
        Taro.switchTab({
          url: "/pages/index/index",
        });
      },
  
      /**
       * 查询前
       * @param params
       */
      // beforeSearch(params) {
      //   this.listData = [];
      //   if (params) {
      //     this.searchParams = { ...this.searchParams, ...params };
      //     this.modalShow = false;
      //   }
      //   this.pagination.pageNumber = 1;
      //   this.getData();
      // },
  
      /**
       * 获取数据
       * @returns {Promise<void>}
       */
      // async getData() {
      //   const res = await request.get(
      //     "/crm-octm/v1/app/scanner/scanCodeRecord/findAppByTerminalOutbound",
      //     {
      //       ...this.pagination,
      //       ...this.searchParams,
      //     }
      //   );
      //   console.log(res);
      //   this.listData = [...this.listData, ...res.records];
      //   this.pagination.totalPage = res.pages;
      //   console.log(this.listData);
      // },
  
      /**
       * 下拉
       */
      // listScroll() {
      //   const { pageNumber, totalPage } = this.pagination;
      //   if (pageNumber < totalPage) {
      //     this.pagination.pageNumber = this.pagination.pageNumber + 1;
      //     this.getData();
      //   }
      // },
    },
  };
  </script>
  
  <style scoped></style>
  