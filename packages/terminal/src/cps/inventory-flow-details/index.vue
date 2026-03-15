<template>
  <bm-layout
    title="库存流水明细"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <movable-area style="height: 100%;width: 100%;">
      <div class="redeem-prizes-record">
        <div class="search-box">
          <picker class="pickerType" mode="selector" name="country" :value="index" @change="projectChange($event)"
                  :range="leaveList" range-key="dictValue" placeholder="请选择">
            <div class="picker" v-if="leaveList.length">
              {{ leaveList[index] ? leaveList[index].dictValue : "请选择操作单据类型" }}
            </div>
            <!-- <div class="picker" v-else>请选择</div> -->
            <!-- <input type="text" v-model="keyword"  @confirm="resetPagination" placeholder="请输入产品串码或产品名称"> -->
          </picker>
          <div class="clear-button" v-if="this.keyword" @click="clearPickerType">x</div>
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
            <div class="item-data-box" v-for="(i, index) in listData" :key="index" @click="inventoryDetails(i.id)">
              <!-- <div><span class="fzbig">{{ i.productName }}</span></div>
              <div> <span class="code">{{ i.productCode }}</span></div> -->
              <div class="row"><span class="title">{{
                  stockChangeType[i.changeType] ? stockChangeType[i.changeType].dictValue : ""
                }}-{{ i.relateOrderCode ? i.relateOrderCode : i.operationCode }}</span><span class="value">{{
                  processStatusType[i.approveStatus] ? processStatusType[i.approveStatus].dictValue : ""
                }}</span></div>
              <div class="row-list">
                <div class="row-list-value"><span>日期：</span><span>{{ i.createTime }}</span></div>
                <div class="row-list-value"><span>商品数量：</span><span>{{ i.number || 0 }}</span></div>
                <div class="row-list-value"><span>商品名称：</span><span>{{ i.productName || '' }}</span></div>
                <div class="row-list-value"><span>批次号：</span><span>{{ i.batchNo || '' }}</span></div>
                <!-- <div class="row-list-value"><span>占用数量：</span><span>{{ i.occupyNumber || "" }}</span></div> -->
              </div>
              <div class="recover"><span class="recover-button" v-if="i.changeType == '2' && i.approveStatus == '1'"
                                         @click="recoverbtn(i.id)">追回</span></div>
            </div>
          </scroll-view>
          <div v-else class="placeholder">
            <img src="../../assets/images/not-data.png" alt=""/>
            <span>暂无数据</span>
          </div>
        </div>

      </div>
      <movable-view direction="all" class="float-button">
        <div  id="touchmove-button" @click="modalShow = true">筛</div>
      </movable-view>
    </movable-area>


    <Modal :show.sync="modalShow" :options="searchFormOptions" @confirm="beforeSearch"></Modal>
  </bm-layout>
</template>

<script>
import './index.scss'
import request from "@/utils/request";
import Modal from "../../components/search-form-modal";

import Taro from "@tarojs/taro";

export default {
  name: "index",
  components: {
    Modal
  },
  data() {
    return {
      keyword: "",// 查询参数
      index: -1,
      detailsType: "",
      listData: [{}], // 列表数据
      pagination: {
        page: 1,
        size: 10,
        totalPage: 0,
      }, // 分页
      requestUrl: '/crm-octm/v1/scanner/productStock/findByDetail',
      terminalCode: "", //终端编码
      productCode: "", // 商品编码
      leaveList: [],
      modalShow: false,
      searchFormOptions: [
        {
          title: "扫码时间",
          type: "dateRange",
          field: "createTimeStart",
          field2: "createTimeEnd",
        },{
          title: "商品编码",
          type: "input",
          field: "productCode",
        },{
          title: "商品名称",
          type: "input",
          field: "productName",
        },{
          title: "商品价格",
          type: "input",
          field: "price",
        },{
          title: "单据编码",
          type: "input",
          field: "relatedOrderCode",
        },
      ], // 查询表单配置项
      // dictCode:{
      //   keyword:"",
      //   dictValue:""
      // }
      stockChangeType: {},// 单据类型
      processStatusType: {}, //审批状态
      allowRequest: true
    }
  },

  onLoad(options) {
    const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
    this.terminalCode = ter ? ter.terminalCode : "" //终端编码
    // this.getLeaveList()
    // this.getDictCode()
  },
  onShow() {
    this.getDictCode()
  },

  methods: {

    clearPickerType() {
      this.keyword = ''
      this.index = -1
      this.detailsType = ''
      this.resetPagination()
    },

    /**
     * 补货
     */

    /**
     * 下拉到底
     */
    onScroll() {
      const {page, totalPage} = this.pagination;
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

      this.getListData()
    },

    /**
     * 查询前置
     */
    beforeSearch(params) {
      this.listData = [];
      this.pagination.page = 1;
      if (params) {
        this.pagination = {...this.pagination, ...params};
        console.log(this.pagination);
        this.modalShow = false;
      }
      this.getListData();
    },

    // 选择预约项目
    projectChange(e) {
      console.log('picker发送选择改变，携带下标为', e)
      this.keyword = this.leaveList[e.detail.value].dictCode
      this.detailsType = this.leaveList[e.detail.value].dictCode
      this.index = e.detail.value
      this.resetPagination()
    },

    // 追回
    recoverbtn(id) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        cancelText: "取消",
        content: "确认追回?",
        success: async (res) => {
          if (res.confirm) {
            Taro.showLoading({title: "提交中..."});
            try {
              await request.get(`/crm-octm/v1/scanner/productStock/recovery?id=${id}`);
              Taro.showToast({
                title: "追回成功",
                icon: "none",
                duration: 3000,
              });
            } catch (e) {
              const {message} = e.data
              const err = message
              Taro.showToast({
                title: err || "追回失败",
                icon: "none",
                duration: 3000,
              });
            }
          }
        },
      });
    },

    // 库存详情
    inventoryDetails(id) {
      // Taro.navigateTo({
      //   url: `/cps/inventory-details/index?id=${id}`,
      //   success: (res) => {
      //   }
      // });
    },

    /**
     * 获取列表数据
     */
    async getListData() {
      const {totalPage, page} = this.pagination
      if (totalPage && totalPage < page  && this.allowRequest) {
        return
      }
      this.allowRequest = false
      console.log(this.terminalCode, '66666666666');
      Taro.showLoading({title: "加载中..."});
      const res = await request.get(this.requestUrl, {
        ...this.pagination,
        terminalCode: this.terminalCode || "",
        operationCode: "",
        changeType: this.keyword || ""
      })
      if(page === 1) {
        this.listData = []
      }
      console.log(res);
      this.pagination.totalPage = res.pages

      this.listData = [...this.listData, ...res.records]
      this.allowRequest = true
      Taro.hideLoading()

    },
    /**
     * 获取数据字典
     * @param dictFields 数据字典code
     */
    async getDictCode(dictFields = ['octm_product_stock_change_type', "cps_process_status"]) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      let stockChangeType = {}
      let processStatusType = {}
      this.leaveList = res.octm_product_stock_change_type

      res.octm_product_stock_change_type.forEach((i) => {
        if (!stockChangeType[i.dictCode]) {
          stockChangeType[i.dictCode] = {
            ...i,
          };
        }
      })

      res.cps_process_status.forEach((i) => {
        if (!processStatusType[i.dictCode]) {
          processStatusType[i.dictCode] = {
            ...i,
          };
        }
      })
      this.stockChangeType = stockChangeType
      this.processStatusType = processStatusType
      this.getListData()

    },
  }
}
</script>

<style scoped>

</style>
