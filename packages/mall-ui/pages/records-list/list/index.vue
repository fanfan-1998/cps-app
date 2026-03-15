<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 17:30:22
 * @Description:
-->
<template>
  <view class="mall-records-list">
    <view
      @tap="handleViewDetail(item)"
      v-for="(item, index) in data"
      :key="index"
      class="records-list-item"
    >
      <view class="status">
        {{ statusStr[item.orderStatus] }}
      </view>
      <view class="product">
        <view
          class="product-item"
          v-for="(goods, index) in item.orderDetailVos"
          :key="index"
        >
          <img
            mode="aspectFill"
            class="product-image"
            v-if="goods.goodsListView && goods.goodsListView.length"
            :src="`${imgPath}/crm-venus/v1/venus/images/${goods.goodsListView[0].fileCode}.id`"
            alt=""
          />
          <view class="product-info">
            <view class="product-name">{{ goods.goodsName }}</view>
            <view class="product-num">
              <span>{{ goods.goodsIntegral }}积分</span>
              <span>x{{ goods.goodsNumber }}</span>
            </view>
          </view>
        </view>
      </view>
      <view class="detail">
        <view class="row">
          <span>兑换积分</span>
          <span>{{ item.payIntegral }}</span>
        </view>
        <view class="row">
          <span>兑换数量</span>
          <span
            >x{{
              item.orderDetailVos
                ? item.orderDetailVos.reduce(
                    (a, b) => a + (b.goodsNumber ?? 0),
                    0
                  )
                : 0
            }}</span
          >
        </view>
        <view class="row">
          <span>兑换时间</span>
          <span>{{ item.createTime }}</span>
        </view>
        <view class="row">
          <span>兑换单号</span>
          <span>{{ item.orderCode }}</span>
        </view>
        <view class="row" v-if="['2', '3'].includes(item.orderStatus)">
          <span>发货时间</span>
          <span>{{ item.orderDeliverTime }}</span>
        </view>
        <view class="row" v-if="['3'].includes(item.orderStatus)">
          <span>完成时间</span>
          <span>{{ item.orderCompleteTime }}</span>
        </view>
      </view>
      <view class="record-footer" v-if="item.orderStatus == '2'">
        <view
          @tap.stop="handleConfirm(item)"
          :class="customerType == 'consumer' ?
            'button-red' :
            'button'"
          >确认收货</view>
      </view>
    </view>

    <view
      v-if="!data.length && customerType == 'consumer'"
      class="no-scan-record-red">
      <view class="img" />
    </view>

    <view
      v-if="!data.length && customerType != 'consumer'"
      class="no-scan-record">
      <view class="img" />
      暂无数据
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { getBaseUrl } from 'util'
import request from "@/utils/request";
import { mall } from '../../../main'

export default {
  name: "WalletList",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  data() {
    return {
      imgPath: getBaseUrl(),
      statusStr: {
        '1': '待发货',
        '2': '待收货',
        '3': '已完成'
      }
    };
  },
  methods: {
    // 确认收货
    handleConfirm(item) {
      const _this = this;
      Taro.showModal({
        title: "提示",
        content: "请确认您是否收到了积分商品",
        success: function (res) {
          if (res.confirm) {
            _this.sign(item);
          }
        },
      });
    },
    // 签收
    sign(item) {
      Taro.showLoading({
        title: "签收中...",
        mask: true,
      });
      const data = [item];
      request
        .post(mall.SIGN_FOR_GOODS, data)
        .then((response) => {
          Taro.hideLoading();
          this.$emit("refreshList");
        })
        .catch((err) => {
          Taro.hideLoading({
            noConflict: true,
          });
        });
    },
    // 查看详情
    handleViewDetail(item) {
      const {
        recipient,
        recipientPhone,
        recipientAddress,
        logisticsCompany,
        trackingNumber,
      } = item;
      const query = `?recipient=${recipient}&recipientPhone=${recipientPhone}
      &recipientAddress=${recipientAddress}&logisticsCompany=${logisticsCompany || ''}
      &trackingNumber=${trackingNumber || ''}`;

      Taro.navigateTo({
        url: '/cps/integral-goods/records/detail/index' + query,
      })
    },
  },
};
</script>
