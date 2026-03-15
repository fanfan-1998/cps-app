<template>
  <bm-layout
    title="订单详情"
    :header="true"
  >
    <div class="scan-code-warehousing-detail-page">
      <div class="scan-code-warehousing-detail-body">
        <div class="scan-code-warehousing-detail-top">
          <span>{{ orderStatus[infoData.orderStatus] ? orderStatus[infoData.orderStatus].dictValue : "" }}</span>
        </div>
        <div class="scan-code-warehousing-detail-card">
          <div class="scan-code-warehousing-detail-card_title">
            基本信息
          </div>
          <div class="scan-code-warehousing-detail-card_row">
            <span class="label ordercode">订单编号</span>
            <!-- <span class="value">{{ infoData.orderCode }}</span> -->
            <div class="copy_order">
              <span class="value">{{ infoData.orderCode }}</span><span class="divider">|</span><span
                class="copy-btn"
                :data-ordernum="infoData.orderCode"
                @tap="copyCDK"
              >复制</span>
            </div>
          </div>

          <div class="blackblock">
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">终端</span><span
                class="value"
              >{{ infoData.terminalName }}</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">销售公司</span><span
                class="value"
              >{{ infoData.replaceOrderDetailVoList ? infoData.replaceOrderDetailVoList[0].companyName : '' }}</span>
            </div>
            <div
              v-if="infoData.orderSourceType !== 'factory'"
              class="scan-code-warehousing-detail-card_row row_div"
            >
              <span class="label">供货商</span><span class="value">{{ infoData.dealerName }}</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">订单类型</span><span
                class="value"
              >{{ infoData.orderTypeName }}</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">下单人</span><span
                class="value"
              >{{ infoData.orderCreateName }}</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">下单时间</span><span
                class="value"
              >{{ infoData.orderDate }}</span>
            </div>
          </div>
        </div>
        <div
          v-for="(i, index) in infoData.replaceOrderDetailVoList"
          :key="index"
          class="scan-code-warehousing-detail-card"
        >
          <div class="scan-code-warehousing-detail-card_title">
            产品信息{{ i.index }}
          </div>
          <div class="card_info_box">
            <img
              :src="baseImageUrl + i.primaryPictureUrl + '.id'"
              alt=""
            >
            <div>
              <div class="">
                <span class="label" /><span class="value">{{ i.productName }}</span>
              </div>
              <div class="flex flex-center">
                <span class="value code_txt2">{{ i.productCode }}</span>
              </div>

              <div class="flex flex-center">
                <span class="label">规格：</span><span class="value">{{ i.spec }}</span>
              </div>
              <div class="flex flex-center">
                <span class="label">批次号：</span><span
                  class="value"
                >{{ i.productBatch || "" }}</span>
              </div>
            </div>
          </div>
          <div class="row_div mt16">
            <span class="label">订单数量</span><span class="value">{{ i.quantity }}</span>
          </div>
          <div class="row_div">
            <span class="label">已入库数量</span><span class="value">{{ i.doneDealQty }}</span>
          </div>
          <div class="row_div">
            <span class="label">待入库数量</span><span class="value">{{
              i.quantity - i.doneDealQty
            }}</span>
          </div>
        </div>
      </div>
      <div
        v-if="showScanButton"
        class="page-button"
      >
        <div
          class="button-sxg"
          @click="goPage"
        >
          去扫码
        </div>
      </div>
      <div
        v-if="['staging', 'returned', 'rejected'].includes(infoData.orderStatus) && infoData.orderSourceType !== 'dealer'"
        class="page-button"
      >
        <div
          class="button-sxg"
          @click="gotoPageOrderByOrderType"
        >
          编辑
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro"
import './index.scss'
import request from "../../../utils/request";
import {getBaseUrl} from "util";

export default {
  name: "ScanCodeWarehousingDetail",
  data() {
    return {
      infoData: {},
      baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
      showScanButton: false,
      orderStatus: {},
      accessoriesOrder: '', // 辅料订单
    }
  },

  async onLoad(options) {
    console.log(options);
    // 获取数据字典
    let dictFields = ['dms_order_state']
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
    this.orderStatus = orderStatus
    this.getData(options.orderCode)
  },
  methods: {
    /**
     * 跳转页面
     */
    goPage() {
      const {orderSourceType, orderCode, deliveryList} = this.infoData;

      // 经销商要货 或者 其它要货(向寿仙谷要赠品、卖品)但发货单数量为1的
      if (orderSourceType === "dealer" || this.accessoriesOrder) {
        const infoData = orderSourceType === "dealer" || this.accessoriesOrder ? this.infoData : {...deliveryList[0], ...this.infoData}

        Taro.navigateTo({
          url: '/views/scan-code/index?type=scanCodeWarehousing',
          success: res => {
            res.eventChannel.emit('getDataWarehousing', {
              type: 'default',
              data: infoData,
            });
          }
        })
      } else {
        Taro.navigateTo({url: `/cps/shipping-list/index?sourceType=3&orderCode=${orderCode}&orderInfo=${JSON.stringify(this.infoData)}`})
      }
    },

    async getData(idOrCode) {
      Taro.showLoading({title: '查询中....'})

      try {
        const res = await request.get('/crm-octm/v1/replaceOrderVo/replaceOrderVo/findDetailByIdOrCode', {idOrCode})

        // 完全发货 、部分发货
        const status = ["shipped", "partShipped", "portion"];

        if (status.includes(res.orderStatus)) {

          // 赠品,卖品,辅料订单
          if (res.orderSourceType === 'factory') {

            // 赠品,卖品 判断待入库数量是否为0 scanFlag 且 有发货单
            this.showScanButton = !!(res.deliveryList && res.deliveryList.length > 0 && !res.scanFlag);

            // 辅料 判断入库数量是否为0
            this.accessoriesOrder = res.accessoriesFlag === '1'
            if (this.accessoriesOrder) {
              this.showScanButton = !res.scanFlag
            }
          } else {
            this.showScanButton = true;
          }
        }

        res.orderTypeName = res.orderType === 'standard' ? '商品要货' : res.orderType === 'custom' ? '定制订单' : '赠品要货'

        if (res.orderSourceType === 'dealer') {
          res.orderTypeName = '向经销商请货';
        }
        res.replaceOrderDetailVoList.forEach((i, index) => {
          i.index = this.numberToChinese(index + 1)
        })
        this.infoData = res
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 1000)
      }
    },

    /**
     * 编辑订单
     */
    async gotoPageOrderByOrderType() {
      let orderInfo = this.infoData;
      let url;
      console.log(orderInfo, 'orderInfo');
      if (orderInfo.orderSourceType === 'factory') {
        url = ['custom', 'standard'].includes(orderInfo.orderType) ? `/cps/sales-form/index?orderType=${orderInfo.orderType}&edit=true` : '/cps/select-goods/index?orderType=free&edit=true'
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
        isFollowSend: orderInfo.isFollowSend, // 是否随货发走
        dealerCode: orderInfo.dealerCode, //  供货商编码
        dealerName: orderInfo.dealerName, //  供货商名称
        dealer: orderInfo.dealerCode, //  供货商编码
        performanceSystem: orderInfo.performanceSystem, //  履约系统
        userCode: orderInfo.userCode,
        fullName: orderInfo.fullName,
        replaceOrderDetailVoList: orderInfo.replaceOrderDetailVoList, // 商品详情
      }
    },

    numberToChinese(number) {
      const units = ['', '十', '百', '千', '万', '十', '百', '千', '亿', '十', '百', '千', '万'];
      const chars = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      const nums = number.toString().split('').reverse();
      let chinese = '';

      for (let i = 0; i < nums.length; i++) {
        const num = Number(nums[i]);

        if (i === 0 && num === 0) {
          continue;
        }

        if (i > 0 && num === 1 && chinese === '') {
          chinese = units[i];
          continue;
        }

        chinese = chars[num] + units[i] + chinese;
      }

      return chinese;
    },

    // 一键复制事件
    copyCDK(e) {
      console.log("复制兑换码");

      Taro.setClipboardData({
        data: e.currentTarget.dataset.ordernum,
        success(res) {
          Taro.showToast({title: "复制成功", icon: "none", duration: 2000})
        },
        fail(res) {
          Taro.showToast({title: "复制失败", icon: "none", duration: 2000})
        }
      })
    },
  }
}
</script>

<style scoped>

</style>
