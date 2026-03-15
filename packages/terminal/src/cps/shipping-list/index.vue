<template>
  <bm-layout title="选择发货单" :header="true" style="height: 100%">
    <div class="supplier-page">
      <searchInput @confirm="confirmInputSearch" placeholder="请输入发货单编码"></searchInput>
      <div class="list-container">
        <div class="list-content">
          <scroll-view :scroll-y="true" style="height: 100%" @scrolltolower="scrollToLower" v-if="listData.length > 0">
            <div class="list-item" v-for="(i, key) in listData" :key="key" @click="checkData(i)"
                 v-if="sourceType !== '2' || (sourceType === '2' && i.receiptStatus === 'complete')">
              <div class="item-left">
                <div class="left_title">{{ i.deliveryCode }}</div>
                <p class="item_info" style="margin-bottom: 10px">终端名称: {{ i.payerName }}</p>
                <p class="item_info" style="margin-bottom: 10px">终端编码: {{ i.payerCode }}</p>
                <p class="item_info">地址:{{ i.detailedAddress }}</p>
                <div>
                  <p class="item-info title"
                     style="font-weight: 600;margin-top: 20rpx">商品
                    <span class="row-button" @click.stop="goSubpage(i, 'goods')">查看全部商品</span>
<!--                    <span class="row-button" @click.stop="goSubpage(i, 'record')">查看入库记录</span>-->
                  </p>
                  <div class="item-info productNameStr-box">
                    <template v-for="(p, index) in i.productNames">
                      <p v-if="index < 5" style="margin-top:20rpx;color:#d35b1d;font-size: 30rpx;" :key="index">
                        <span>{{ p }}</span></p>
                    </template>
                  </div>
                </div>
              </div>
              <div class="item-right" v-if="i.allow">
                <radio :checked="i.id === checkedData.id" color="#facd68"/>
              </div>
              <div class="trapezoid" :class="{'allow':  i.allow}">{{ i.receiptStatusName }}</div>
            </div>
          </scroll-view>
          <div class="placeholder" v-if="listData.length === 0">
            <img src="../../assets/images/not-order.png" alt="">
            <span>暂无发货单</span>
          </div>
        </div>
      </div>
      <div class="button_content">
        <div @click="gotoScanningPage" class="button-sxg">确认</div>
      </div>
    </div>
    <div class="float-button" @click="modalShow = true">筛</div>
    <Modal :show.sync="modalShow" @confirm="beforeSearch"></Modal>
  </bm-layout>

</template>

<script>
import {getBaseUrlCrm} from "util/config"
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import searchInput from "../../components/search-input";
import Modal from "../../components/modal";
import "../supplier/index.scss"

export default {
  name: "index",
  components: {
    searchInput,
    Modal
  },
  data() {
    return {
      sourceType: "", // 2: 源单退货  3: 商品入库
      listData: [], // 列表数据
      dictListData: [], // 数据字典
      checkedData: {}, // 选中数据
      searchParams: { // 查询条件
        page: 1,
        size: 5,
        deliveryCode: '',
        cusCode: Taro.getStorageSync("terminalVoItem").terminalCode
      },
      tabsValue: '1',
      modalShow: false,
      orderCode: '', // 订单编码
    }
  },
  mounted() {

  },
  async onLoad(options) {
    console.log(options);
    this.sourceType = options.sourceType;
    this.orderCode = options.orderCode || '';
    this.orderInfo = options.orderInfo && JSON.parse(options.orderInfo);
    await this.getDictListData()
    await this.getList();
  },

  methods: {

    /**
     * 选中数据
     * @param val 点击的数据
     */
    checkData(val) {
      if (!val.allow) {
        this.checkedData = {}
      } else {
        this.checkedData = val
      }
    },

    /**
     * 类型切换
     * @param value
     */
    checkTab(value) {
      this.tabsValue = value;
      this.getList();
    },

    /**
     * 获取数据字典
     * @returns {Promise<void>}
     */
    async getDictListData() {
      const dictFieldsToString = '?dictTypeCodeList=' + ['warehousing_status'].join('&dictTypeCodeList=')
      this.dictListData = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList${dictFieldsToString}`);
    },

    /**
     * 查询前置
     */
    beforeSearch(params) {
      this.listData = [];
      this.searchParams.page = 1;
      if (params) {
        this.searchParams = {...this.searchParams, ...params};
        console.log(this.searchParams);
        this.modalShow = false;
      }
      this.getList();
    },

    /**
     * 查询
     */
    async getList() {
      Taro.showLoading({title: "加载中...."})
      this.searchParams.orderCode = this.orderCode;
      this.searchParams.receiptStatusStr = this.sourceType === '3' ? 'not_send,partial' : 'complete';
      const url = getBaseUrlCrm() + "/crm-oms/v1/api/cps/delivery/findVoByPage"
      const res = await request.get(url, this.searchParams)

      res.records.forEach(deliveryOrder => {
        // 入库状态 对应的 数据字典
        const dict = this.dictListData.warehousing_status.find(item => item.dictCode === deliveryOrder.receiptStatus)
        deliveryOrder.receiptStatusName = dict.dictValue

        // 根据 退货 和 入库 判断不同的选中逻辑
        const allowStatus = this.sourceType === '3' ? ['not_send', 'partial'] : ['complete']
        deliveryOrder.allow = allowStatus.includes(deliveryOrder.receiptStatus)

        // 将商品列表 去重展示
        const productNames = deliveryOrder.detailAddList.map(item => item.goodsName)
        deliveryOrder.productNames = Array.from(new Set(productNames))
      })
      this.listData = this.searchParams.page === 1 ? res.records : [...this.listData, ...res.records]
      this.totalPage = res.pages
      Taro.hideLoading()
    },


    /**
     * 下拉到底部
     * @param val
     */
    scrollToLower(val) {
      if (this.searchParams.page < this.totalPage) {
        this.searchParams.page = this.searchParams.page + 1;
        this.getList();
      }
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
      this.searchParams.deliveryCode = e.detail.value;
      this.resetPagination()
    },

    /**
     * 跳转子页面
     * @param i
     * @param pageName 页面类型 goods '商品' record '历史'
     */
    goSubpage(i, pageName) {
      Taro.navigateTo({
        url: `/cps/shipping-list/delivery-order-product-info/index?sourceType=${this.sourceType}&pageName=${pageName}`,
        success: res => {
          res.eventChannel.emit('getOrderInfo', i);
        }
      })
    },

    /**
     * 跳转扫码页
     */
    gotoScanningPage() {
      if (JSON.stringify(this.checkedData) === '{}') {
        Taro.showToast({title: "请选择发货单", duration: 1500, icon: "none"});
        return;
      }
      const orderInfo = this.orderInfo ? {...this.orderInfo, ...this.checkedData} : this.checkedData
      console.log(orderInfo, this.sourceType);
      Taro.navigateTo({
        url: `/views/scan-code/index?type=${this.sourceType === '3' ? 'scanCodeWarehousing' : 'salesReturn'}&sourceType=${this.sourceType}&orderInfo=${JSON.stringify(orderInfo)}`,
        success: res => {
          this.sourceType === '2' && res.eventChannel.emit('getDataSalesReturn', {type: 'source', data: orderInfo});
          this.sourceType === '3' && res.eventChannel.emit('getDataWarehousing', {type: 'default', data: orderInfo});
        }
      })
    }
  }
}
</script>

