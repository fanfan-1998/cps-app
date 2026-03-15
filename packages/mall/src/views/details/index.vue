<!--
 * @Author: yuanshengsong
 * @Date: 2021-09-14 10:09:37
 * @LastEditTime: 2021-12-04 15:02:47
 * @LastEditors: liyang
 * @Description: 商品详情
-->
<template>
  <div class="details">
    <div class="swipper-container">
      <swiper
        class="swipper"
        :duration="duration"
        :interval="interval"
        :circular="isCircular"
        :autoplay="isAutoplay"
        :indicator-dots="hasIndicatorDots"
      >
        <swiper-item
          v-for="(item, idx) in goodsData.pictureForCarouselArray"
          :key="idx"
        >
          <image
            :src="item"
            class="slide-image"
            mode="aspectFit"
          />
        </swiper-item>
      </swiper>
    </div>
    <div class="line">
      <div class="integrals">
        {{ goodsData.price }} 积分
      </div>
      <div class="intro">
        {{ goodsData.name }}
      </div>
    </div>
    <div class="line">
      <div class="">
        <rich-text
          :nodes="goodsData.details"
          space="ensp"
        />
      </div>
    </div>
    <div class="img-container">
      <img
        v-for="url in goodsData.pictureForDetailsArray"
        :key="url"
        :src="url"
        alt=""
        mode="aspectFit"
      >
    </div>
    <div class="bottom">
      <div class="left">
        <span class="title">剩余积分：</span>
        <span>{{ app.mallInfos.integrals.num }}</span>
      </div>
      <div class="right">
        <view
          class="button add"
          @tap="clickButton(1)"
        >
          加入购物车
        </view>
        <view
          class="button buy"
          @tap="clickButton(2)"
        >
          立即兑换
        </view>
      </div>
    </div>
    <at-float-layout
      :is-opened="showAct"
      :on-close="handleClose"
    >
      <div class="float-layout-container">
        <img
          :src="goodsData.pictureForList"
          alt=""
          mode="aspectFit"
        >
        <div class="content">
          <div class="title">
            {{ goodsData.name }}
          </div>
          <div class="integrals">
            {{ goodsData.price }} 积分
          </div>
          <at-input-number
            :width="200"
            :min="0"
            :step="1"
            :value="inputValue"
            :on-change="handleNumberChange"
          />
        </div>
      </div>
      <div class="button-container">
        <view
          v-if="type === 1"
          class="button buy"
          @tap="goPage"
        >
          添加到购物车
        </view>
        <view
          v-if="type === 2"
          class="button buy"
          @tap="goPage"
        >
          立即兑换
        </view>
      </div>
      <view
        class="close"
        @tap="close"
      />
    </at-float-layout>
    <view
      class="package-box"
      @tap="goPackage"
    >
      <view class="number">
        {{ getAllNum }}
      </view>
      <image
        class="package"
        :src="packageImg"
        mode="aspectFit"
      />
    </view>
  </div>
</template>
<script>
import "./index.scss";
import "taro-ui-vue/dist/style/components/float-layout.scss";
import "taro-ui-vue/dist/style/components/input-number.scss";
import "taro-ui-vue/dist/style/components/icon.scss";
import Taro from "@tarojs/taro";
import { goods, home } from "@/api";
import request from "@/utils/request";
import { mapState } from "vuex";
const packageImg = require("../../assets/images/index/package.png");

export default {
  name: "Details",
  data() {
    return {
      current: 1,
      duration: 500,
      interval: 5000,
      isCircular: false,
      isAutoplay: true,
      hasIndicatorDots: true,
      showAct: false,
      type: 0,
      inputValue: 1,
      goodsData: {
        pictureForCarouselArray: [],
        pictureForDetailsArray: [],
      },
      id: "",
      integral: 0,
      packageImg
    };
  },
  computed: mapState({
    cart: (state) => state.cart,
    app: (state) => state.app,
    getAllNum() {
      return this.$store.getters.allNum;
    },
  }),
  created() {
    // 获取上个页面带过来的id
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.id = params.id;
    if (this.id) {
      this.getDetails();
    }
  },
  methods: {
    // 去购物车
    goPackage(){
      Taro.navigateTo({
        url: "/views/car/index",
      });
    },
    // 获取详情
    async getDetails() {
      const url = `${goods.GOOODS_DETAILS}${this.id}`;
      const res = await request.get(url);
      if (res) {
        this.goodsData = res;
      }
    },
    // 按钮点击
    clickButton(val) {
      this.showAct = true;
      this.type = val;
    },
    handleClose() {
      this.showAct = false;
    },
    // 输入框改变事件
    handleNumberChange(val) {
      this.inputValue = val;
    },
    // 页面跳转
    goPage() {
      this.showAct = false;
      const { type } = this;
      let url = "";
      if (type === 1) {
        url = "views/car/index";
        Taro.showToast({
          title: "加入购物车成功",
          icon: "none",
          duration: 1000,
        });
        setTimeout(() => {
          this.$store.commit("addCart", {
            ...this.goodsData,
            nums: this.inputValue,
            imagePath: this.goodsData.pictureForList,
            title: this.goodsData.name,
            integral: this.goodsData.price,
          });
        }, 1000);
      }
      if (type === 2) {
        url = "views/confirm/index";
        Taro.setStorageSync("settleProductList", [
          {
            ...this.goodsData,
            imagePath: this.goodsData.pictureForList,
            nums: this.inputValue,
          },
        ]);
        Taro.navigateTo({
          url,
        });
      }
    },
    // 关闭底部弹出层
    close() {
      this.showAct = false;
    },
  },
};
</script>