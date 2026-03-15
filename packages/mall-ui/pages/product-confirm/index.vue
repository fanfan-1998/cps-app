<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 15:48:34
 * @Description: 兑换确认
-->
<template>
  <bm-layout title="兑换确认" :header="true">
    <view class="mall-product-confirm-page">
      <view class="address">
        <view
          class="title"
          :class="{'title-red': customerType == 'consumer'}">确认收货信息</view>

        <view class="info" @tap="handleChangeAddress">
          <view class="left" v-if="commonUseAddress">
            <view class="user-header">
              <span class="name">{{ commonUseAddress.contactName }}</span>
              <span class="phone">{{ commonUseAddress.contactPhone }}</span>
            </view>
            <view class="detail-address">
              {{ commonUseAddress.districtCode
              }}{{ commonUseAddress.detailedAddress }}
            </view>
          </view>
          <view class="left" v-else>
            <view class="select-location">请选择收货地址</view>
          </view>
          <view class="arrow"></view>
        </view>
      </view>

      <view class="product">
        <view
          class="title"
          :class="{'title-red': customerType == 'consumer'}">确认兑换商品信息</view>
        <view class="product-list">
          <view
            class="product-item"
            v-for="(product, index) in cashGoods"
            :key="index"
          >
            <img
              class="product-image"
              v-if="product.goodsListView && product.goodsListView.length"
              :src="`${imgPath}/crm-venus/v1/venus/images/${product.goodsListView[0].fileCode}.id`"
              mode="aspectFill"
              alt=""
            />
            <view class="product-info">
              <view class="product-name">{{ product.goodsName }}</view>
              <view class="product-num">
                <span>兑换数量</span>
                <view class="car-num">
                  <view
                    @tap="handleCarNum('reduce', product)"
                    class="num-button"
                    >-</view
                  >
                  <input
                    type="number"
                    @blur="(e) => handleNumInput(e, product)"
                    class="num-input"
                    :value="product.quantity"
                  />
                  <view @tap="handleCarNum('add', product)" class="num-button"
                    >+</view
                  >
                </view>
              </view>
              <view class="integral">
                所需积分{{ product.totalIntegral }}
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="footer">
        <view class="left">
          <span>共{{ totalChooseNumber }}件</span>
          <span class="integral">合计{{ totalChooseIntegral }}积分</span>
        </view>
        <view @tap="handleCash"
          :class="customerType == 'consumer' ?
            'bm-button bm-button-linear bm-button-linear-red' :
            'bm-button bm-button-linear'"
          >立即兑换</view
        >
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { mapState } from "vuex";
import request from "@/utils/request"; // 这里的request 是指向的引用模块的request
import { mall } from "../../main";
import { Layout, ScrollView } from "bm-ui/components";
import { getBaseUrl } from "util";

export default {
  name: "product-confirm",
  props: {
    cashType: {
      type: String,
      default: "",
    },
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  components: {
    "bm-layout": Layout,
    "bm-scroll-view": ScrollView,
  },
  data() {
    return {
      imgPath: getBaseUrl(),
      // 结算类型 car：购物车，immediately：立即兑换
      // cashType: "car",
    };
  },
  computed: mapState({
    cashGoods(state) {
      return this.cashType === "car"
        ? this.$store.getters.cashCarGoods
        : state.cart.cashImmediatelyGoods;
    },
    totalChooseNumber(state) {
      return this.cashType === "car"
        ? this.$store.getters.totalChooseNumber
        : this.$store.getters.totalImmediatelyNumber;
    },
    totalChooseIntegral(state) {
      return this.cashType === "car"
        ? this.$store.getters.totalChooseIntegral
        : this.$store.getters.totalImmediatelyIntegral;
    },
    commonUseAddress() {
      return this.$store.getters.getUserCommonUsedAddress;
    },
  }),
  onLoad(options) {
    this.$store.commit('getUserDefaultAddress')
    const { type } = options;
    if (type) {
      this.cashType = type;
    }
  },
  created() {
  },
  methods: {
    // 购物车数量处理
    handleCarNum(act, item) {
      this.$store.commit("changeCarNumber", {
        id: item.id,
        act,
        cashType: this.cashType,
      });
    },
    // 数量输入
    handleNumInput(e, item) {
      const quantity = e.detail.value;
      this.$store.commit("changeCarNumber", {
        id: item.id,
        act: "input",
        quantity,
        cashType: this.cashType,
      });
    },
    // 兑换
    async handleCash() {
      /**
       * 客户类型 customerType
       * 经销商:dealer
       * 终端:terminal
       * 消费者:consumer
       * 导购:guide
       */
      if (this.commonUseAddress) {
        Taro.showLoading({
          title: "提交中...",
          mask: true,
        });
        const res = await Taro.getLocation({
          // isHighAccuracy: true, // 开启高精度定位
          // altitude: true, // 传入 true 会返回高度信息，由于获取高度需要较高精确度，会减慢接口返回速度
          type: "gcj02", // wgs84 返回 gps 坐标，gcj02 返回可用于 openLocation 的坐标
          highAccuracyExpireTime: 3000, // 高精度定位超时时间(ms)，指定时间内返回最高精度，该值3000ms以上高精度定位才有效果
        });
        const { latitude, longitude, errMsg } = res;
        if (errMsg != "getLocation:ok") {
          console.log("获取定位失败");
        }

        const user = Taro.getStorageSync("userInfo");
        const data = {
          customerCode: user.participatorCode,
          customerName: user.participatorName,
          customerType: this.customerType,
          recipient: this.commonUseAddress.contactName,
          recipientPhone: this.commonUseAddress.contactPhone,
          recipientAddress:
            this.commonUseAddress.districtCode +
            this.commonUseAddress.detailedAddress,
          orderDetailDtos: this.cashGoods.map((e) => {
            return {
              goodsCode: e.goodsCode,
              goodsIntegral: e.goodsPrice,
              goodsName: e.goodsName,
              goodsNumber: e.quantity,
            };
          }),
          payIntegral: this.totalChooseIntegral,
          longitude,
          latitude,
        };
        request.post(mall.SUBMIT_MALL_ORDER, data).then((response) => {
          Taro.hideLoading({
            noConflict: true,
          });
          if(response) {
            Taro.redirectTo({
              url: "/cps/integral-goods/success/index",
            });
          }
        });
      } else {
        Taro.showToast({
          title: "请选择收货地址",
          icon: "none",
          duration: 3000,
        });
      }
    },
    // 切换收货地址
    handleChangeAddress() {
      Taro.navigateTo({
        url: "/cps/integral-goods/address/index",
      });
    },
  },
};
</script>
