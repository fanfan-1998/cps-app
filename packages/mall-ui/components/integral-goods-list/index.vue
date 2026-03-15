<!--
 * @Author: Tang Hao
 * @Date: 2023-05-17 10:40:42
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-26 10:22:01
 * @Description: 积分兑换
-->
<template>
  <view>
    <!-- 积分兑换 -->
    <view class="exchange-list">
      <view
        class="exchange-list-item"
        v-for="(goods, index) in integralGoods"
        :key="index"
      >
        <view @tap="() => goPage(3, goods)">
          <view class="img">
            <!-- mode = scaleToFill, aspectFit, aspectFill, widthFix -->
            <img
              v-if="goods.goodsListView && goods.goodsListView.length"
              :src="`${imgPath}/crm-venus/v1/venus/images/${goods.goodsListView[0].fileCode}.id`"
              mode="aspectFill"
              alt=""
            />
          </view>
          <view class="exchange-title">{{ goods.goodsName }}</view>
          <view class="info">
            <view class="text"> {{ goods.goodsPrice }}积分 </view>
            <view
              :class="customerType == 'consumer' ? 'add-btn-red' : 'add-btn'"
              @tap.stop="() => addCart(goods)"></view>
          </view>
        </view>
      </view>
    </view>

    <view
      v-if="!integralGoods.length && customerType == 'consumer'"
      class="no-scan-record-red">
      <view class="img" />
    </view>
    <view
      v-if="!integralGoods.length && customerType != 'consumer'"
      class="no-scan-record">
      <view class="img" />
      暂无数据
    </view>

    <!-- 购物车 -->
    <view
      :class="customerType == 'consumer' ? 'shopping-cat-btn-red' : 'shopping-cat-btn'"
      @tap="() => goPage(2)">
      <view class="shopping-cat-num">{{ getAllNum }}</view>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import { mapState } from "vuex";
import "./index.scss";
import { getBaseUrl } from 'util'

export default {
  name: "integral-goods-item",
  props: {
    integralGoods: {
      type: Array,
      default: () => [],
    },
    customerType: {
      type: String,
      default: 'terminal'
    }
  },
  data() {
    return {
      imgPath: getBaseUrl(),
    };
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
  }),
  methods: {
    goPage(type, item) {
      let path = "";
      // 购物车
      if (type === 2) {
        path = "/cps/integral-goods/shopping-car/index";
      }
      // 商品详情
      if (type === 3) {
        path = `/cps/integral-goods/product-detail/index?id=${item.id}`;
      }
      Taro.navigateTo({
        url: path,
      });
    },
    addCart(item) {
      Taro.showToast({
        title: "添加成功",
        icon: "none",
        duration: 3000,
      });
      this.$store.commit("addCart", {
        ...item,
        quantity: 1,
      });
    },
  },
};
</script>
