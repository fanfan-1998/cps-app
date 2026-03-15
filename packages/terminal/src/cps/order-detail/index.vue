<script>
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import "../order-confirm/index.scss"
import {getImageBaseUrl} from "util/config";

export default {
  name:"order-detail",
  data() {
    return {
      imageBaseURL: getImageBaseUrl(),
      orderDetail: {},
      orderType: ""
    }
  },
  onLoad(options) {
    if(options.id) {
      this.orderType = options.orderType
      this.getDetail(options.id, options.orderType)
    }
  },
  methods: {
    /**
     * 获取详情
     * @param id 商品id
     * @param orderType 订单类型 有值为 "采购订单" 无值为 "请货订单"
     * @returns {Promise<void>}
     */
    async getDetail(id, orderType) {
      const requestURL = orderType ?  "/crm-octm/v1/replaceOrder/replaceOrder/findDetailById" : "/crm-sfa/v1/replaceOrder/replaceOrder/findDetailById"
      const res = await request.get(requestURL, {id})
      this.orderDetail = res
      this.orderDetail.productList  = res.replaceOrderDetailVoList
    },

    /**
     * 复制文本
     */
    copyText() {
      Taro.setClipboardData({
        data: this.orderDetail.orderCode,
        success(res) {
          Taro.showToast({title: "复制成功", icon: "none", duration: 1000})
        },
        fail(res) {
          Taro.showToast({title: "复制失败", icon: "none", duration: 1000})
        }
      })
    }
  }
}
</script>

<template>
  <bm-layout title="订单详情" :header="true">
    <div class="order-confirm_page">
      <div class="user-info_box">
        <div class="user-info_item">
          <span style="font-weight: 600;font-size: 30rpx" id="orderCode">{{ orderDetail.orderCode }}</span>
          <img class="copy_box" src="../../assets/images/copy.png" @click="copyText" alt="">
        </div>
        <div class="user-info_item"><span class="label">下单时间:</span><span>{{ orderDetail.createTime }}</span></div>
      </div>
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/iocn6.png" alt="">客户信息</div>
        <div class="user-info_item"><span class="label">终端信息:</span><span>{{ orderDetail.terminalName }}</span></div>
        <div class="user-info_item" v-if="!orderType"><span class="label">上级客户:</span><span>{{ orderDetail.dealerName }}</span></div>
        <div class="user-info_item"><span class="label">联系人:</span><span>{{ orderDetail.shopkeeperName }}</span></div>
        <div class="user-info_item"><span class="label">联系电话:</span><span>{{ orderDetail.shopkeeperPhone }}</span></div>
        <div class="user-info_item"><span class="label">收货地址:</span><span>{{ orderDetail.terminalAddress }}</span></div>
      </div>

      <div class="order-info_box">
        <div class="order-info_title"><img src="../../assets/images/expense.png" alt="">订单信息</div>
        <div class="order_goods_content">
          <div class="goods_box" v-for="i in orderDetail.productList">
            <img :src="imageBaseURL + i.primaryPictureUrl + '.id'" alt="">
            <div class="goods_box_right">
              <div class="title">{{ i.productName }}</div>
              <div class="goods_code"><span>商品编码: </span><span>{{ i.productCode }}</span></div>
              <div class="number_box">
                <div><span>x</span><span class="number_text">{{ i.quantity }}</span><span>{{ i.salesUnit }}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
