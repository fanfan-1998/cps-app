<!--
 * @Author: 程新智
 * @Date: 2021-09-13 20:02:58
 * @LastEditTime: 2021-12-04 15:01:28
 * @LastEditors: liyang
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/mall/src/views/car/index.vue
-->
<template>
  <div class="car-content">
    <!-- 顶部 -->
    <div class="content-top">
      <div class="car-title">商品数量（{{ getAllNum }}）</div>
      <view
        v-show="getChooseNum"
        class="car-del"
        @tap="deleteCart"
      >
        删除
      </view>
    </div>
    <!-- 购物车列表 -->
    <div class="car-list">
      <view
        v-for="(item, index) in cart.carts"
        :key="index"
        class="car-item"
        @tap="isChooseFn(item)"
      >
        <div class="item-content">
          <div class="item-choose">
            <span v-if="!item.isChoose" class="choose-def" />
            <img v-else src="../../assets/images/car/car-ok.png" />
          </div>
          <div class="item-img">
            <img :src="item.imagePath" mode="aspectFit" />
          </div>
          <div class="item-right">
            <div class="right-top">
              <view class="text">{{ item.title }}</view>
              <view class="label">
                <!-- {{ item.typeName + "商品" }} -->
                <bm-form-text :value="item.type" dictCode="goodsTypes" />
              </view>
            </div>
            <div class="right-bottom">
              <span class="bottom-img" @click.stop="reduceFn(item)">
                <img src="../../assets/images/car/car-reduce.png" />
              </span>
              <span class="bottom-center">{{ item.nums }}</span>
              <span class="bottom-img" @click.stop="addFn(item)">
                <img src="../../assets/images/car/car-add.png" />
              </span>
              <span class="botton-integral">{{ item.integral }}积分</span>
            </div>
          </div>
        </div>
      </view>
    </div>
    <!-- 购物车底部 -->
    <car-bottom />
  </div>
</template>

<script>
import "./index.scss";
import carBottom from "./car-bottom/index";
import { mapState } from "vuex";
import { isJumpMall } from "@/utils/common";
export default {
  components: {
    carBottom,
  },
  name: "Car",
  data() {
    return {};
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
    getChooseNum() {
      return this.$store.getters.chooseNum === 0 ? false : true;
    },
  }),
  mounted() {
    isJumpMall();
    console.log("popstate>>>>", window?.history?.pushState);
    // if (window.history && window.history.pushState) {
    //   // 往历史记录里面添加一条新的当前页面的url
    //   history.pushState(null, null, document.URL);
    //   // 给 popstate 绑定一个方法 监听页面刷新
    //   window.addEventListener("popstate", this.backChange, false);
    // }
  },
  destroyed() {
    // window.removeEventListener("popstate", this.backChange, false); //false阻止默认事件
  },
  methods: {
    backChange(e) {
      const origin = window.location.origin;
      console.log("popstate>>>>", e);
      const params = JSON.parse(
        decodeURIComponent(getUrlPrames()?.params || "{}")
      );
      if (params?.path) {
        window.location.href = `${origin}/terminal/index`;
      }
    },
    getString(string, num = 22) {
      if (string && string.length > num) {
        return string.slice(0, num) + "...";
      }
      return string || "-";
    },
    computeChoose(v) {
      let array = this.cart.carts;
      array.forEach((element) => {
        element.isChoose = v;
      });
      this.computeFn();
    },
    // 设置carts
    computeFn() {
      this.$store.commit("setCarts", this.cart.carts);
    },
    //是否选中商品
    isChooseFn(item) {
      item.isChoose = !item.isChoose;
      this.computeFn();
    },
    //增加商品
    addFn(item) {
      item.nums++;
      // item.integral = item.integral * item.nums;
      this.computeFn();
    },
    //减少商品
    reduceFn(item) {
      item.nums != 1 ? item.nums-- : item.nums;
      // item.integral = item.integral * item.nums;
      this.computeFn();
    },
    // 删除商品
    deleteCart() {
      this.$store.commit("deleteCart");
    },
  },
};
</script>
