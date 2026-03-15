<template>
    <bm-layout title="出库记录" :header="true">
      <div class="container">
        <div class="icon-container">
           <div class="your-truck-icon-url">
            <img src="../../../assets/images/出库成功.png" class="truck-icon">
           </div>
           <div class="success-text">
            <div class="gift">
              <span class="gift-code">{{ totalGift }}</span>
              <span class="gift-text">赠品</span>
            </div>
           </div>
        </div>
        <div class="quantity-btn">
          <div class="view-result-btn" @click="goDetailPage">查看本次扫码结果</div>
          <div class="view-result-btn" @click="goScancodePage">继续扫码</div>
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
    name: "DeliverySuccessful",
    data() {
      return {
        scanCodeInfo:{},
        totalGift:'',//赠品数量
        totalNormal:'',//本品数量
      };
    },
    created() {
      const scanCodeInfo = wx.getStorageSync('scanCodeInfo')
      this.scanCodeInfo = scanCodeInfo;
      this.totalGift = scanCodeInfo.totalGift
      this.totalNormal = scanCodeInfo.totalNormal
    },
    methods: {

      goScancodePage() {
        wx.removeStorageSync('scanCodeInfo');
        wx.navigateBack()
      },

      goDetailPage() {
        wx.removeStorageSync('scanCodeInfo');
        Taro.redirectTo({
          url:`../detail/index?orderCode=${this.scanCodeInfo.data[0].batchNo}`,
        });
      },

      // 返回首页
      goBackHome (){
        wx.removeStorageSync('scanCodeInfo');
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
