<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 16:16:57
 * @Description:
-->

<template>
  <bm-layout title="购物车" :header="true">
    <view class="mall-shopping-car-page">
      <checkbox-group @change="handleCarSelect">
        <view v-for="(item, index) in cart" class="car-list-item" :key="index">
          <at-swipe-action
            :onClick="(e) => handleActionClick(e, item)"
            autoClose
            :options="swipeActionOptions"
          >
            <view class="car-item">
              <checkbox
                :value="item.id"
                :class="{'c-radio': customerType == 'consumer'}"
                :checked="item.isChoose"
                :disabled="item.isShelf == '2'"
              ></checkbox>
              <view class="flex-1 shopping-car-info">
                <view class="car-info">
                  <view class="img-container">
                    <img
                      class="car-img"
                      v-if="item.goodsListView && item.goodsListView.length"
                      :src="`${imgPath}/crm-venus/v1/venus/images/${item.goodsListView[0].fileCode}.id`"
                      mode="aspectFill"
                      alt=""
                    />
                    <view v-if="item.isShelf == '2'" class="down-shelf-tips">商品下架</view>
                  </view>

                  <view class="flex-1 car-detail">
                    <view class="car-title">{{ item.goodsName }}</view>
                    <view class="car-text" v-if="item.isShelf == '1'">
                      <span class="integral"> {{ item.goodsPrice }}积分 </span>
                      <view class="car-num">
                        <view
                          @tap="handleCarNum('reduce', item)"
                          class="num-button"
                          >-</view
                        >
                        <input
                          type="number"
                          @input="(e) => handleNumInput(e, item)"
                          class="num-input"
                          :value="item.quantity"
                        />
                        <view
                          @tap="handleCarNum('add', item)"
                          class="num-button"
                          >+</view
                        >
                      </view>
                    </view>
                  </view>
                </view>
                <view class="total">
                  <view class="down-shelf-tips">
                    {{ item.isShelf == '2' ?
                      '商品已下架 暂不支持兑换' : ''
                    }}
                  </view>
                  <view v-if="item.isShelf == '1'">
                    小计 {{ item.totalIntegral }} 积分
                  </view>
                </view>
              </view>
            </view>
          </at-swipe-action>
        </view>
      </checkbox-group>

      <view class="footer">
        <view class="flex-1">
          <view class="option-row">
            <span class="row-1">
              <label @tap="handleSelect" class="checkbox">
                <checkbox
                  :class="{'c-radio': customerType == 'consumer'}"
                  :checked="selectAll" />全选
              </label>
              <span class="selected">已选{{ totalChooseNumber }}件</span>
            </span>
          </view>
          <view class="option-row">
            <span> 积分合计：{{ totalChooseIntegral }} </span>
          </view>
        </view>
        <view
          :class="customerType == 'consumer' ?
            'bm-button bm-button-linear bm-button-linear-red' :
            'bm-button bm-button-linear'"
            @tap="handleCash">订单确认</view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { mapState } from "vuex";
import { getBaseUrl } from 'util'
import {
  Layout,
  ScrollView
} from "bm-ui/components";

export default {
  name: "shopping-car",
  components: {
    'bm-layout': Layout,
    'bm-scroll-view': ScrollView,
  },
  props: {
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  data() {
    return {
      imgPath: getBaseUrl(),
      carData: [],
      selectAll: false,
      selectedId: [],
      totalIntegral: 0,
      residueIntegral: 0,

      swipeActionOptions: [
        {
          text: "取消",
          style: {
            backgroundColor: "#6190E8",
          },
        },
        {
          text: "删除",
          style: {
            backgroundColor: "#FF4949",
          },
        },
      ],
    };
  },
  computed: mapState({
    cart: (state) => state.cart.carts,
    totalChooseNumber() {
      return this.$store.getters.totalChooseNumber;
    },
    totalChooseIntegral() {
      return this.$store.getters.totalChooseIntegral;
    },
  }),
  created() {
    // 获取购物车数据
    this.$store.commit("getCarList");
  },
  methods: {
    // 购物车数量处理
    handleCarNum(act, item) {
      this.$store.commit("changeCarNumber", {
        id: item.id,
        act,
      });
    },
    // 数量输入
    handleNumInput(e, item) {
      const quantity = e.detail.value;
      this.$store.commit("changeCarNumber", {
        id: item.id,
        act: 'input',
        quantity
      });
    },
    // 购物车勾选事件
    handleCarSelect(e) {
      this.$store.commit("chooseCar", [...e.detail.value]);
    },
    // 全选
    handleSelect() {
      this.selectAll = !this.selectAll;
      this.$store.commit(
        "chooseCar",
        this.selectAll ? this.cart.filter(i => i.isShelf == '1').map((o) => o.id) : []
      );
    },
    // 删除购物车
    handleActionClick(e, item) {
      const { text } = e;
      if (text == "删除") {
        this.$store.commit("deleteCar", item.id);
      }
    },
    // 结算
    handleCash() {
      const select = this.cart.filter((o) => o.isChoose)
      if (select && select.length) {
        Taro.navigateTo({
          url: "/cps/integral-goods/product-confirm/index",
        });
      } else {
        Taro.showToast({
          title: "请选择结算商品",
          icon: "none",
          duration: 2000,
        });
      }
    }
  },
};
</script>
