<script>
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import "./index.scss"
import {getImageBaseUrl} from "@/utils/common";

export default {
  name: "CouponDetail",
  data() {
    return {
      verifyCode: '', // 核销码
      encode: '', // 核销码 - url加密
      baseImageUrl: getImageBaseUrl(),
      cardInfo: {},
      memberInfo: {},
      orderInfo: {},
      productList: [],
    }
  },
  async onLoad(options) {
    await this.getDictCode(["mallCardProperty", "coupon_redemption_status", "coupon_type", "mall_order_source", "mall_order_type", "mallCardBizType"])
    if (options.barCode) {
      this.verifyCode = decodeURIComponent(options.barCode)
      this.encode = options.barCode
      await this.getOrderInfoByBarCode(this.verifyCode);
    }
    if (options.orderCode) {
      await this.getOrderInfoByCode(options.orderCode);
    }
  },
  methods: {

    /**
     * 获取数据字典
     * @returns {Promise<void>}
     */
    async getDictCode(codeList) {
      let str = '?dictTypeCodeList='
        codeList.map((item, index) => {
          str = index < codeList.length - 1 ? `${str}${item}&dictTypeCodeList=` : `${str}${item}`
      })
      this.dictCodeObj = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList${str}`);
    },

    /**
     * 获取详情 - 通过核销订单编码
     * @param orderCode
     */
    async getOrderInfoByCode(orderCode) {
      Taro.showLoading({title: '加载中....'})
      const res = await request.get("/crm-octm/v1/card/order/detail", {
        orderCode
      })
      res.cardPropertyName = this.matchDict('mallCardProperty', res.cardProperty)
      res.bizTypeName = this.matchDict('mallCardBizType', res.bizType)
      res.cardTypeName = this.matchDict('coupon_type', res.cardType)
      res.cardStatusName = this.matchDict('coupon_redemption_status', res.cardStatus)
      const {writeOffDelivery = {}, ...cardInfo} = res
      this.cardInfo = cardInfo
      this.memberInfo = {
        memberCode: res.memberCode || "",
        memberName: res.memberName || "",
        memberPhone: res.memberPhone || "",
      }

      this.orderInfo = {
        orderCode: res.mallOrderCode,
        orderTypeName: this.matchDict("mall_order_type", res.mallOrderType),
        orderSourceName: this.matchDict("mall_order_source", res.mallOrderType),
        createTime: res.mallOrderTime,
      }
      writeOffDelivery.products.forEach(product => {
        product.materialName = product.productName
        product.materialCode = product.productCode
        product.quantity = product.number
      })
      this.productList = writeOffDelivery.products
      Taro.hideLoading()
    },

    /**
     * 获取详情 - 通过核销码查询
     * @param verifyCode
     */
    async getOrderInfoByBarCode(verifyCode) {
      Taro.showLoading({title: '加载中....'})
     const res = await request.post("/crm-octm/v1/card/order/findByVerifyCode", {
        verifyCode
      })

      res.cardPropertyName = this.matchDict('mallCardProperty', res.cardProperty)
      res.bizTypeName = this.matchDict('mallCardBizType', res.bizType)
      res.cardTypeName = this.matchDict('coupon_type', res.cardType)
      res.cardStatusName = this.matchDict('coupon_redemption_status', res.cardStatus)
      const {orderBackVo = {}, ...cardInfo} = res
      this.cardInfo = cardInfo
      this.memberInfo = {
        memberCode: orderBackVo.memberCode || "",
        memberName: orderBackVo.memberName || "",
        memberPhone: orderBackVo.memberPhone || "",
      }
      this.orderInfo = {
        orderCode: orderBackVo.orderCode,
        orderTypeName: this.matchDict("mall_order_type", orderBackVo.orderType),
        orderSourceName: this.matchDict("mall_order_source", orderBackVo.orderSource),
        createTime: orderBackVo.createTime,
      }
      this.productList = orderBackVo.list
      Taro.hideLoading()
    },

    /**
     * 匹配数据字典
     * @param dictType
     * @param code
     * @returns {*}
     */
    matchDict(dictType, code) {
      const findDict = this.dictCodeObj[dictType].find(c => c.dictCode === code)
      return findDict ? findDict.dictValue : ""
    },

    /**
     * 扫码
     * @param type 业务类型
     */
    goScancode(type) {

      Taro.scanCode({
        success: async (e) => {
          this.verifyCode = e.result
          this.encode = encodeURIComponent(this.verifyCode)
          await this.getOrderInfoByBarCode(this.verifyCode)
        },
      });
    },

    /**
     * 前往扫码页
     */
    goScancodePage() {
      Taro.navigateTo({
        url: `/views/scan-code-outbound/index?type=redemption-coupon&verifyCode=${this.encode}`,
      })
    }
  }
}
</script>

<template>
  <bm-layout
    :title="encode ? '卡券详情' : '订单详情'"
    :header="true"
  >
    <div class="coupon-detail-page">

      <template v-if="cardInfo">
        <div class="order-info-box">
          <div class="detail-card">
            <div class="card-tile">卡券信息
              <p v-if="encode" class="title-button" @click="goScancode">
                <span>重新扫码</span>
                <img src="../../../assets/images/scan.png" alt="扫码">
              </p>
            </div>
            <p><span>卡券编码</span><span>{{ cardInfo.cardNo }}</span></p>
            <p><span>业务类型</span><span>{{ cardInfo.bizTypeName }}</span></p>
            <p><span>卡券属性</span><span>{{ cardInfo.cardPropertyName }}</span></p>
            <p><span>卡券类型</span><span>{{ cardInfo.cardTypeName }}</span></p>
            <p><span>有效期</span><span>{{ cardInfo.cardValidPeriod }}</span></p>
            <p><span>激活时间</span><span>{{ cardInfo.cardActivationTime }}</span></p>
            <p><span>失效时间</span><span>{{ cardInfo.cardExpireTime }}</span></p>
            <p><span>卡券状态</span><span :class="[cardInfo.cardStatus === 'ACTIVATED'? 'toRed' : 'toGreen']">{{ cardInfo.cardStatusName }}</span></p>
          </div>
          <div class="detail-card">
            <div class="card-tile">会员信息</div>
            <p><span>会员名称</span><span>{{ memberInfo.memberName }}</span></p>
            <p><span>会员编码</span><span>{{ memberInfo.memberCode }}</span></p>
            <p><span>手机号</span><span>{{ memberInfo.memberPhone }}</span></p>
          </div>
          <div
            v-for="(i, index) in productList"
            :key="index"
            class="detail-card product"
          >
            <img
              :src="baseImageUrl + i.image + '.id'"
              alt="商品图片"
            >
            <div class="product-info">
              <p class="weight">
                {{ i.materialName }}
              </p>
              <p>{{ i.materialCode }}</p>
              <p>{{ i.standardUnit }}</p>
              <p>数量：{{ i.quantity }}</p>
              <p v-if="i.productBatch">批次号：{{ i.productBatch }}</p>
            </div>

          </div>

          <div class="detail-card">
            <div class="card-tile">订单详情</div>
            <p><span>订单编码</span><span>{{ orderInfo.orderCode }}</span></p>
            <p><span>订单类型</span><span>{{ orderInfo.orderTypeName }}</span></p>
            <p><span>订单来源</span><span>{{ orderInfo.orderSourceName }}</span></p>
            <p><span>下单时间</span><span>{{ orderInfo.createTime }}</span></p>
          </div>
        </div>
        <div
          v-if="encode && cardInfo.cardStatus === 'ACTIVATED'"
          class="page-button"
        >
          <div
            class="button-sxg"
            @click="goScancodePage"
          >
            去核销
          </div>
        </div>
      </template>
      <div v-else class="scan-button button-sxg" @click="goScancode">
        <span>扫码</span>
        <img src="../../../assets/images/scan.png" alt="扫码">

      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
