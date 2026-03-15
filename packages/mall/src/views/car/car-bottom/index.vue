<!--
 * @Author: 程新智
 * @Date: 2021-09-14 14:54:34
 * @LastEditTime: 2021-12-04 15:02:03
 * @LastEditors: liyang
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/mall/src/views/car/car-bottom/index.vue
-->
<template>
  <div class="car-bottom">
    <div class="car-left">
      <div class="bottom-one">
        <div class="one-left">
          <view class="bottom-choose" @tap="isChooseFn">
            <span v-if="!getAllChoose" class="choose-def" />
            <img v-else src="../../../assets/images/car/car-ok.png" />
          </view>
          <div>
            <span>全选</span>
          </div>
        </div>
        <div class="integral">积分合计：{{ getIntegral }}</div>
      </div>
      <div class="bottom-two">
        <div>
          <div>
            <span>已选{{ getchooseNum }}件</span>
          </div>
        </div>
        <div class="integral">剩余积分：{{ app.mallInfos.integrals.num }}</div>
      </div>
    </div>
    <div class="car-right">
      <button @tap="onClick">立即兑换</button>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { mapState } from "vuex";
import { isEmpty } from "@/utils/common";
export default {
  props: {},
  data() {
    return {};
  },
  computed: mapState({
    cart: (state) => state.cart,
    app: (state) => state.app,
    getAllChoose() {
      return this.$store.getters.allChoose();
    },
    getchooseNum() {
      return this.$store.getters.chooseNum;
    },
    getIntegral() {
      return this.$store.getters.integral;
    },
  }),
  methods: {
    isChooseFn() {
      const newCarts = this.cart.carts.map((v) => ({
        ...v,
        isChoose: !this.getchooseNum,
      }));
      this.$store.commit("setCarts", newCarts);
    },
    // 立即兑换
    onClick() {
      const chooseGoods = this.cart.carts.filter((v) => v.isChoose === true);
      if (isEmpty(chooseGoods)) {
        Taro.showToast({
          title: "请勾选商品",
          icon: "none",
          duration: 3000,
        });
        return false;
      }
      // 存在不同类型商品！
      let type = chooseGoods[0].type;
      let isSubmit = chooseGoods.every((v) => v.type === type);
      if (!isSubmit) {
        Taro.showToast({
          title: "存在不同类型商品！",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      // 实体商品和虚拟商品不能同时存在
      // let types = chooseGoods.map((item) => item.type === 0);
      // let flagTrue = true,
      //   flagFalse = false;
      // types.forEach((item) => {
      //   // 非
      //   if (item !== flagTrue) {
      //     flagTrue = false;
      //   }

      //   if (item !== flagFalse) {
      //     flagFalse = true;
      //   }
      // });

      // if (flagTrue && !flagFalse) {
      //   Taro.showToast({
      //     title: "实体商品和虚拟商品不能同时存在", // 存在不同类型商品！
      //     icon: "none",
      //     duration: 3000,
      //   });
      //   return;
      // }

      Taro.setStorageSync("settleProductList", chooseGoods);
      Taro.navigateTo({ url: "/views/confirm/index" });
    },
  },
};
</script>
