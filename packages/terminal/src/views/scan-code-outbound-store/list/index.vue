<template>
  <bm-layout title="出库记录" :header="true">


    <div class="scan-code-outBound-store">
      <movable-area style="width: 100%;height: 100%;">
        <!-- <div class="search-content"> -->
        <!--        <div class="search-row">-->
        <!--          <div class="" @click="modalShow = true">-->
        <!--            <i class="iconfont bm-screen"></i>-->
        <!--            <span>筛选</span>-->
        <!--          </div>-->
        <!--        </div>-->
        <div class="search-content">
          <div class="search-row-input">
            <input v-model="searchParams.batchNo" placeholder="请输入出库单号" type="text" />
            <div @click="beforeSearch">
              <i class="iconfont bm-search"></i>
              <span>查询</span>
            </div>
          </div>
        </div>
        <scroll-view :scroll-y="true" scroll-with-animation @scrolltolower="listScroll"
          style="height: 73vh; margin-top: 10px" :scroll-top="0" :lower-threshold="50" :upper-threshold="50">
          <div class="page-center">
            <div class="page-center-card" v-for="(i, index) in listData" :key="index">
              <div>
                <div class="card-title">
                  <span class="toCircle">出</span><span>{{ i.batchNo }}</span>
                </div>
                <p class="page-center-row">
                  <span class="label">出库时间</span><span class="value">{{ i.modifyTime }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">会员名称</span><span class="value">{{ i.memberName }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">手机号</span><span class="value">{{ i.memberPhone }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">整单成交金额</span><span class="value">{{ i.dealAmount }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">终端名称</span><span class="value">{{ i.terminalName }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">终端编码</span><span class="value">{{ i.terminalCode }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">出库人</span><span class="value">{{ i.createName }}</span>
                </p>
                <p class="page-center-row">
                  <span class="label">出库产品信息</span>
                </p>
                <div class="page-center-row">
                  <p v-for="product in i.products">
                    <span class="label">{{ product.productName }}</span><span>x{{ product.number }}</span>
                  </p>
                </div>
                <p class="page-center-row" v-if="i.currentItem && i.currentItem.length">
                  <span class="label">出库赠品信息</span>
                </p>
                <div class="page-center-row" v-if="i.currentItem && i.currentItem.length">
                  <p v-for="item in i.currentItem">
                    <span class="label">{{ item.productName }}</span><span>x{{ item.number }}</span>
                  </p>
                </div>
                <div class="document-closure">
                  <div v-if="i.closeFlag !== 'unableClose' && i.deliveryStatus !== 'close'" class="label"
                    @click="documentClosure(i)">
                    退货关单
                  </div>
                  <div v-else-if="i.deliveryStatus === 'close'" class="closedDocument">
                    已退单
                  </div>
                  <div v-else class="closedDocument">
                    已过期
                  </div>
                </div>
                <!--                <p class="page-center-row"><span class="label">出库赠品信息</span></p>-->
              </div>
            </div>
          </div>
        </scroll-view>

        <div class="page-button">
          <div class="button-sxg" @click="goPage('/views/scan-code-outbound/index?type=scanCodeOutboundStore')">
            创建出库单
          </div>
        </div>
        <movable-view direction='all' inertia class="float-button">
          <div id="touchmove-button" @click="modalShow = true">筛</div>
        </movable-view>
      </movable-area>
      <modal :show.sync="modalShow" :options="searchFormOptions" @confirm="beforeSearch"></modal>
      <!-- </div> -->
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import { debounce } from "@/utils/util";
import request from "../../../utils/request";
import "./index.scss";
import modal from "@/components/search-form-modal/index.vue";

export default {
  name: "index",
  components: { modal },
  data() {
    return {
      listData: [{}],
      pagination: {
        page: 1,
        pageSize: 5,
        size: 5,
        totalPage: 0,
      },
      searchParams: {
        batchNo: "",
        scanAction: "terminal_outbound",
      },
      searchFormOptions: [
        {
          title: "手机号",
          field: "memberPhone",
          type: "input",
        },
        {
          title: "出库时间",
          type: "dateRange",
          field: "startDate",
          field2: "endDate",
          quickField: 'orderTimeStr',
          quickOptions: [{
            label: "本日",
            value: "today",
          }, {
            label: "本周",
            value: "last_seven_days",
          }, {
            label: "本月",
            value: "this_month",
          }],
        },
      ], // 查询表单配置项
      modalShow: false,
      entryPage: {
        data: {},
      }, // 入口页面
      requestEnable: true,
    };
  },
  onShow() {
    // 商品销售
    const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
    this.entryPage.data.terminal = ter;
    this.beforeSearch();
  },
  methods: {
    /**
     * 跳转页面
     */
    goPage(url) {
      Taro.navigateTo({
        url,
      });
    },

    // 单据关闭

    documentClosure: debounce(async function (name) {
      Taro.showLoading({ title: "提交中..." });
      try {

        await request.get(`/crm-octm/v1/delivery/closeDelivery?batchNo=${name.batchNo}`);
        // wx.showToast({
        //   icon: "none",
        //   title: "关闭成功",
        //   duration: 2000,
        //   success:function(){
        //     setTimeout(function () {
        //       // 零售退货与商品退货字段一致 salesReturn
        //       Taro.navigateTo({
        //         url:`/views/scan-code-outbound-store/document-closure/index?type=salesReturn&batchNo=${name.batchNo}&orderInfo=${JSON.stringify(name)}`,
        //       });
        //     }, 1000) //延迟时间
        //   }
        // });
        Taro.navigateTo({
          url: `/views/scan-code-outbound-store/document-closure/index?type=salesReturn&batchNo=${name.batchNo}&orderInfo=${JSON.stringify(name)}`,
        });
        Taro.hideLoading();
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading();
        }, 1000)
        // Taro.showToast({
        //     title: "操作失败",
        //     icon: "none",
        // });
      }
    }, 2000),

    /**
     * 查询前
     * @param params
     */
    beforeSearch(params) {
      this.listData = [];
      if (params) {
        this.searchParams = { ...this.searchParams, ...params };
        this.searchParams.startDate = this.searchParams.startDate && this.searchParams.startDate + ' 00:00:00';
        this.searchParams.endDate = this.searchParams.endDate && this.searchParams.endDate + ' 23:59:59';
        this.modalShow = false;
      }
      this.pagination.page = 1;
      this.getData();
    },

    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData() {
      if(!this.requestEnable) return;
      this.requestEnable = false;
      const { orderInfo, terminal } = this.entryPage.data;
      Taro.showLoading({ title: "加载中..." });
      const res = await request.post(
        "/crm-octm/v1/app/scanner/scanCodeRecord/findAppByTerminalOutbound",
        {
          ...this.pagination,
          ...this.searchParams,
          terminalCode: terminal.terminalCode
        }
      );
      this.requestEnable = true;
      let reg = /^(1[3-9][0-9])\d{4}(\d{4}$)/;
      let systemInfo = await wx.getSystemInfo()
      const result = res.records.map(subArr => {
        if (subArr.products) {
          // 筛选赠品
          subArr.currentItem = subArr.products.filter(currentItem => currentItem.giftFlag == 1)
          subArr.products = subArr.products.filter(arr => arr.giftFlag == 0)
          if (systemInfo.system.indexOf("iOS") !== -1) {
            subArr.createTime = subArr.createTime.replace(/-/g, "/");
          }
          const formTime = new Date(subArr.createTime).getTime()
          const nowTime = new Date().getTime()

          const diffDays = Math.floor((nowTime - formTime) / 86400000)
          // 计算时间，是否超过十四天
          subArr.diffDays = diffDays
          // 手机号脱敏
          subArr.memberPhone = (subArr.memberPhone || '').replace(reg, "$1****$2");
        }

        return subArr;
      })
      this.listData = [...this.listData, ...result];
      this.pagination.totalPage = res.pages;
      Taro.hideLoading();
    },

    /**
     * 下拉
     */
    listScroll() {
      const { page, totalPage } = this.pagination;
      if (page < totalPage) {
        this.pagination.page = this.pagination.page + 1;
        this.getData();
      }
    },
  },
};
</script>

<style scoped></style>
