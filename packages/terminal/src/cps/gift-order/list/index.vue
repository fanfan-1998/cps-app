<template>
  <bm-layout
    title="客情订单记录"
    :header="true"
  >
    <div class="scan-code-outBound-store">
      <movable-area style="width: 100%;height: 100%;">
        <div class="search-content">
          <div class="search-row-input">
            <input
              v-model="searchParams.batchNo"
              placeholder="请输入客情订单号"
              type="text"
            >
            <div @click="beforeSearch">
              <i class="iconfont bm-search" />
              <span>查询</span>
            </div>
          </div>
        </div>
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          style="height: 73vh; margin-top: 10px"
          :scroll-top="0"
          :lower-threshold="50"
          :upper-threshold="50"
          @scrolltolower="listScroll"
        >
          <div class="page-center">
            <div
              v-for="(i, index) in listData"
              :key="index"
              class="page-center-card"
              @click="goPage(`/cps/gift-order/detail/index`, i)"
            >
              <div>
                <div class="card-title">
                  <span class="toCircle">赠</span><span>{{ i.batchNo }}</span>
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
                  <span class="label">出库赠品信息</span>
                </p>
                <div class="page-center-row">
                  <p
                    v-for="(item, productIndex) in i.products"
                    :key="productIndex"
                  >
                    <span class="label">{{ item.productName }}</span><span>x{{ item.number }}</span>
                  </p>
                </div>
                <p
                  v-if="i.fileId"
                  class="page-center-row"
                >
                  <span class="label">附件信息</span>
                </p>
                <p
                  v-if="i.fileId"
                  class="page-center-row"
                >
                  <img
                    :src="baseImageUrl + i.fileId + '.id'"
                    alt="附件"
                    @click.stop="previewImage(baseImageUrl + i.fileId + '.id')"
                  >
                </p>
                <div class="document-closure">
                  <div
                    v-if="i.closeFlag !== 'unableClose' && i.deliveryStatus !== 'close'"
                    class="label"
                    @click.stop="documentClosure(i)"
                  >
                    退货关单
                  </div>
                  <div
                    v-else-if="i.deliveryStatus === 'close'"
                    class="closedDocument"
                  >
                    已退单
                  </div>
                  <div
                    v-else
                    class="closedDocument"
                  >
                    已过期
                  </div>
                </div>
              </div>
            </div>
          </div>
        </scroll-view>

        <div class="page-button">
          <div
            class="button-sxg"
            @click="goPage('/cps/gift-order/scan-code/index?type=scanGiftInput')"
          >
            创建客情订单
          </div>
        </div>
        <!--        <movable-view-->
        <!--          direction="all"-->
        <!--          inertia-->
        <!--          class="float-button"-->
        <!--        >-->
        <!--                    <div id="touchmove-button" @click="modalShow = true">筛</div>-->
        <!--        </movable-view>-->
      </movable-area>
      <modal
        :show.sync="modalShow"
        :options="searchFormOptions"
        @confirm="beforeSearch"
      />
      <!-- </div> -->
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "../../../utils/request";
import { getBaseUrl } from "util";
import {debounce} from "@/utils/util";

import "./index.scss";
import modal from "@/components/search-form-modal/index.vue";

export default {
  name: "GiftOrderList",
  components: { modal },
  data() {
    return {
      baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
      listData: [],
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
    };
  },
  onShow() {
     // 当前登录的终端
    this.entryPage.data.terminal = Taro.getStorageSync("terminalVoItem");
    this.beforeSearch();
  },
  methods: {

    previewImage(url) {
      Taro.previewImage({
        current: url,
        urls: [url],
      });
    },

    /**
     * 跳转页面
     */
    goPage(url, data) {
      Taro.navigateTo({
        url,
        success: (res) => {
          res.eventChannel.emit("getDetailData", data)
        }
      });
    },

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
      const { terminal } = this.entryPage.data;
      Taro.showLoading({ title: "加载中..." });
      const res = await request.post(
        "/crm-octm/v1/allGiftDelivery/findAllGiftByConditions",
        {
          ...this.pagination,
          ...this.searchParams,
          terminalCode: terminal.terminalCode
        }
      );

      this.listData = [...this.listData, ...res.records];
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

    // 单据关闭
    documentClosure: debounce(async function (data) {
      Taro.showLoading({ title: "提交中..." });
      try {
        await request.get(`/crm-octm/v1/delivery/closeDelivery?batchNo=${data.batchNo}`);
        Taro.navigateTo({
          url: `../scan-code/index?type=salesReturn&batchNo=${data.batchNo}&orderInfo=${JSON.stringify(data)}`,
        });
        Taro.hideLoading();
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading();
        }, 1000)
      }
    }, 2000),
  },
};
</script>

<style scoped></style>
