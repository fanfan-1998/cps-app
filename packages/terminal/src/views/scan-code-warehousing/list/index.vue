<template>
  <bm-layout title="订单列表" :header="true">
    <div class="tabs">
      <div class="tab"
           @click="changeOrderType(i.dictCode)"
           v-for="i in dictCodeObj.dms_order_state"
           :class="{ 'active': searchParams.orderStatus === i.dictCode}">{{ i.dictValue }}
      </div>
    </div>
    <div v-if="showNotDataImage" class="not-data-box">
      <img src="../../../assets/images/not-order.png" alt="">
      <div>暂无订单信息</div>
    </div>
    <div class="scan-code-store-page" v-if="listData.length">

      <scroll-view
        :scroll-y="true"
        scroll-with-animation
        @scrolltolower="listScroll"
        style="height: 85vh; margin-top: 10px"
        :scroll-top="0"
        :lower-threshold="50"
        :upper-threshold="50"

      >
        <div class="page-center">
          <div
            class="page-center-card"
            v-for="(i, index) in listData"
            :key="index"
          >
            <div
              @click="
                goPage(
                  '/views/scan-code-warehousing/detail/index?orderCode=' +
                    i.orderCode
                )
              "
            >
              <div class="card-title row">
                <span class="toCircle">订单编号</span>
                <span class="orderCode">{{ i.orderCode }}</span>
                <div class="state">
                  {{ orderStatus[i.orderStatus] ? orderStatus[i.orderStatus].dictValue : "" }}
                </div>
              </div>
              <div class="blackblock">
                <div class="center-row">
                  <span class="label">终端</span
                  ><span class="value">{{ i.terminalName }}</span>
                </div>
                <div class="center-row">
                  <span class="label">订单类型</span
                  ><span class="value">{{ i.orderTypeName }}</span>
                </div>
                <div class="center-row" v-if="i.orderSourceType !== 'factory'">
                  <span class="label">供货商</span
                  ><span class="value">{{ i.dealerName }}</span>
                </div>
                <div class="center-row">
                  <span class="label">下单人</span
                  ><span class="value">{{ i.orderCreateName }}</span>
                </div>
                <div class="center-row">
                  <span class="label">下单时间</span
                  ><span class="value">{{ i.orderDate }}</span>
                </div>
              </div>
              <div class="button-box" v-if="i.orderSourceType !== 'dealer'">
                <div class="button-sxg" v-if="i.orderStatus === 'awaitApprove'" @click.stop="takeBackOrder(i)">追回
                </div>
                <div class="button-sxg" v-if="i.orderStatus === 'waitShipped'" @click.stop="closeOrder(i)">关闭</div>
                <div class="button-sxg" v-if="['staging', 'returned', 'rejected'].includes(i.orderStatus)"
                     @click.stop="getDetail(i)">编辑
                </div>
              </div>
            </div>
          </div>
        </div>
      </scroll-view>
    </div>
    <div class="float-button" @click="modalShow = true">筛</div>
    <modal :show.sync="modalShow" :options="searchFormOptions" @confirm="beforeSearch"></modal>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import modal from "../../../components/search-form-modal";
import "./index.scss";
import request from "../../../utils/request";

export default {
  name: "index",
  components: {
    modal,
  },
  data() {
    return {
      showNotDataImage: false,
      switchTabs: [
        {
          label: "出库记录",
          value: "1",
        },
        {
          label: "入库记录",
          value: "2",
        },
      ],
      tabsValue: "1",
      listData: [],
      pagination: {
        page: 1,
        size: 10,
        totalPage: 0,
      },
      searchParams: {
        orderStatus: '',
        returnCode: "",
      },
      modalShow: false,
      // orderStatus: {
      //   ordered: "已下单",
      //   portion: "部分入库",
      //   all_in: "已入库",
      //   canceled: "已取消",
      //   awaitApprove:"审批中",
      //   rejected: "驳回",
      //   returned: "追回",
      //   waitShipped: "待发货",
      // },

      // 数据字典
      dictCodeObj: {
        dms_order_state: [], // 订单状态
      },

      orderStatus: {},
      searchFormOptions: [
        {
          title: "商品编码",
          field: "productCode",
          type: "input",
        },
        {
          title: "商品名称",
          field: "productName",
          type: "input",
        },
        {
          title: "订单编码",
          field: "orderCode",
          type: "input",
        },
        {
          title: "经销商名称",
          field: "dealerName",
          type: "input",
        }, {
          title: "下单人名称",
          field: "orderCreateName",
          type: "input",
        },
        {
          title: "下单时间",
          type: "dateRange",
          field: "startDate",
          field2: "endDate",
          quickField: "orderTimeStr",
          quickOptions: [{
            label: "今天",
            value: "today",
          }, {
            label: "本月",
            value: "this_month",
          }, {
            label: "最近7天",
            value: "last_seven_days",
          }],
        }, {
          title: "发货单编码",
          type: "input",
          field: "deliverCode",
        },
      ], // 查询表单配置项

      allowRequest: true, // 允许请求
    };
  },
  created() {
    // this.getData();
    this.getDictCode()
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

    /**
     * 类型切换
     * @param value
     */
    changeOrderType(value) {
      console.log(value);
      this.searchParams.orderStatus = value;
      this.beforeSearch({...this.searchParams});
    },


    /**
     * 查询前置
     */
    beforeSearch(params) {
      const orderStatus = this.searchParams.orderStatus;
      this.listData = [];
      this.pagination.page = 1;
      this.searchParams = {orderStatus} // 重置查询 不重置 订单状态 的查询
      if (params) {
        this.searchParams = {...this.searchParams, ...params};
      }
      if (this.searchParams.startDate) {
        this.searchParams.startDate = decodeURIComponent(this.searchParams.startDate + " 00:00:00")
      }
      if (this.searchParams.endDate) {
        this.searchParams.endDate = decodeURIComponent(this.searchParams.endDate + " 23:59:59")
      }
      this.modalShow = false;
      this.getData();
    },

    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData() {
      if(!this.allowRequest) return;
      this.allowRequest = false;
      const params = {
        ...this.pagination,
        ...this.searchParams,
        terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
      };

      Taro.showLoading({title: "加载中..."})
      try {
        const res = await request.get(
          "/crm-octm/v1/replaceOrderVo/replaceOrderVo/findByPage",
          params
        );
        res.records.forEach((item) => {
          if (item.orderSourceType === 'factory') {
            item.orderTypeName = item.orderType === 'standard' ? '标准订单' : '免费订单'
          }

          if (item.orderSourceType === 'dealer') {
            // item.orderTypeName =  '向经销商请货';
            item.orderTypeName = '经销商订单';
          }
          if (item.orderType === 'custom') {
            item.orderTypeName = '定制化订单';
          }

        })
        this.listData = [...this.listData, ...res.records];
        this.pagination.totalPage = res.pages;
      } finally {
        this.showNotDataImage = !this.listData.length;
        Taro.hideLoading()
        this.allowRequest = true;
      }
    },

    /**
     * 获取数据字典
     * @param dictFields 数据字典code
     */
    async getDictCode(dictFields = ['dms_order_state']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      let orderStatus = {}
      if (res.dms_order_state) {
        res.dms_order_state.forEach((i) => {
          if (!orderStatus[i.dictCode]) {
            orderStatus[i.dictCode] = {
              ...i,
            };
          }
        })
      }
      res.dms_order_state = res.dms_order_state.filter((i) => i.dictDesc.indexOf('notFilter') === -1)
      res.dms_order_state.unshift({
        dictCode: "",
        dictValue: '全部'
      })
      this.dictCodeObj.dms_order_state = res.dms_order_state
      this.orderStatus = orderStatus
      this.getData()
    },

    /**
     * 下拉
     */
    listScroll() {
      const {page, totalPage} = this.pagination;
      if (page < totalPage) {
        this.pagination.page = this.pagination.page + 1;
        this.getData();
      }
    },

    /**
     * 获取详情
     * @param order 订单
     * @returns {Promise<void>}
     */
    async getDetail(order) {
      if (!this.allowRequest) return;
      this.allowRequest = false;
      Taro.showLoading({title: "加载中..."})
      try {
        const res = await request.get("/crm-octm/v1/replaceOrder/replaceOrder/findDetailById", {id: order.id})
        await this.gotoPageOrderByOrderType(res)
      } finally {
        Taro.hideLoading()
        this.allowRequest = true;
      }
    },

    /**
     * 编辑订单
     * @param orderInfo 订单详情
     */
    async gotoPageOrderByOrderType(orderInfo) {

      let url;
      if (orderInfo.orderSourceType === 'factory') {

        if (['custom', 'standard'].includes(orderInfo.orderType)) {
          url = `/cps/sales-form/index?orderType=${orderInfo.orderType}&edit=true`
          console.log(orderInfo, 'orderInfo.orderSourceType');
        }
        if (orderInfo.orderType === 'free') {
          url = '/cps/select-goods/index?orderType=free&edit=true'
        }
      }

      Taro.navigateTo({
        url,
        success: async (res) => {
          orderInfo.orderType === 'free' && res.eventChannel.emit('getSupplier', this.editDataOfFreeOrder(orderInfo));
          ['custom', 'standard'].includes(orderInfo.orderType) && res.eventChannel.emit('getOrderInfo', orderInfo)
        }
      })
    },


    /**
     * 免费订单数据
     * @param orderInfo
     */
    editDataOfFreeOrder(orderInfo) {
      return {
        orderCode: orderInfo.orderCode,
        id: orderInfo.id,
        saleCompany: orderInfo.replaceOrderDetailVoList[0].companyCode, // 所属公司编码
        saleCompanyName: orderInfo.replaceOrderDetailVoList[0].companyName, // 所属公司名称
        printModelCode: orderInfo.printModelCode, // 打印模板编码
        printModelName: orderInfo.printModelName, // 打印模板
        printCount: orderInfo.printCount, // 打印联数
        isFollowSend: orderInfo.isFollowSend, // 打印联数
        dealerCode: orderInfo.dealerCode, //  供货商编码
        dealerName: orderInfo.dealerName, //  供货商名称
        dealer: orderInfo.dealerCode, //  供货商编码
        performanceSystem: orderInfo.performanceSystem, //  履约系统
        userCode: orderInfo.userCode,
        fullName: orderInfo.fullName,
        replaceOrderDetailVoList: orderInfo.replaceOrderDetailVoList, // 商品详情
      }
    },

    /**
     * 追回订单
     * @param order
     */
    takeBackOrder(order) {
      Taro.showModal({
        title: '追回',
        content: '确认追回？',
        success: (res) => {
          if (res.confirm && this.allowRequest) {
            this.allowRequest = false;
            Taro.showLoading({title: "提交中..."})
            try {
              request.post(`/crm-octm/v1/replaceOrder/replaceOrder/recoverOrder?orderCode=${order.orderCode}`, {orderCode: order.orderCode})
              Taro.showLoading({title: "数据同步中..."})
              setTimeout(() => {
                this.beforeSearch()
                this.allowRequest = true;
                Taro.hideLoading()
              }, 2000)

            } catch (error) {
              this.allowRequest = true;
              Taro.hideLoading()
            }
          }
        }
      })
    },

    /**
     * 关闭订单
     * @param order
     */
    closeOrder(order) {
      Taro.showModal({
        title: '关闭',
        content: '确认关闭？',
        success: (res) => {
          if (res.confirm && this.allowRequest) {
            this.allowRequest = false;
            Taro.showLoading({title: "提交中..."})
            try {
              request.patch(`/crm-octm/v1/replaceOrder/replaceOrder/handleClose?orderCode=${order.orderCode}`, {orderCode: order.orderCode})
              Taro.showLoading({title: "数据同步中..."})
              setTimeout(() => {
                this.allowRequest = true;
                this.beforeSearch()
                Taro.hideLoading()
              }, 2000)
            } catch (e) {
              this.allowRequest = true;
              Taro.hideLoading()
            }
          }
        }
      })
    },
  },
};
</script>

<style scoped></style>
