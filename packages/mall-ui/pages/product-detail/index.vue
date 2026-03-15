<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 17:35:52
 * @Description: 
-->
<template>
  <bm-layout title="积分商品详情页" :header="true">
    <view class="mall-product-detail-page">
      <swiper
        class="product-swiper"
        indicator-color="#999"
        indicator-active-color="#333"
        :circular="true"
        :indicator-dots="true"
        :autoplay="true"
      >
        <swiper-item
          class="swiper-item"
          v-for="(item, index) in swiperData"
          :key="index"
        >
          <img class="swiper-image" mode="aspectFill" :src="item.url" />
        </swiper-item>
      </swiper>

      <view class="product-info">
        <view class="product-price"> {{ productDetail.goodsPrice }}积分 </view>
        <view class="product-name">{{ productDetail.goodsName }}</view>
      </view>
      <bm-divider
        content="商品介绍"
        line-color="#DDDDDD"
        />
      <view
        class="product-detail-content"
        v-html="productDetail.goodsDetailText"
      ></view>
      <bm-divider
        content="商品详情"
        line-color="#DDDDDD"
        />
      <view class="product-detail-images">
        <image
          mode="widthFix"
          class="image"
          :src="item.url"
          v-for="(item, index) in productDetailImages"
          :key="index"
        />
      </view>

      <view class="footer">
        <!-- <view class="integral">剩余积分：200000</view> -->
        <view :class="customerType == 'consumer' ? 'buttons-red' : 'buttons'">
          <view class="button-item" @tap="handleShowDialog('car')"
            >加入购物车</view
          >
          <view class="button-item" @tap="handleShowDialog('cash')"
            >立即兑换</view
          >
        </view>
      </view>

      <view class="dialog" v-if="dialgeShow">
        <view class="close" @tap="dialgeShow = false"></view>
        <view class="product-dialog-header">
          <img
            class="product-dialog-image"
            mode="aspectFill"
            :src="mainImage"
          />
          <view class="product-dialog-title">{{
            productDetail.goodsName
          }}</view>
        </view>
        <view class="integral"> {{ productDetail.goodsPrice }}积分 </view>
        <view class="product-dialog-num">
          <span>兑换数量</span>
          <view class="car-num">
            <view @tap="handleCarNum('reduce')" class="num-button">-</view>
            <input
              type="number"
              @input="(e) => handleNumInput(e)"
              class="num-input"
              :value="number"
            />
            <view @tap="handleCarNum('add')" class="num-button">+</view>
          </view>
        </view>
        <view
          @tap="handleDialogConfirm"
          :class="customerType == 'consumer' ? 
            'bm-button bm-button-linear product-dialog-button bm-button-linear-red' : 
            'bm-button bm-button-linear product-dialog-button'"
        >
          {{ dialogType === "car" ? "添加到购物车" : "立即兑换" }}
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "@/utils/request"; // 这里的request 是指向的引用模块的request
import { mall } from '../../main'
import {
  Layout,
  ScrollView
} from "bm-ui/components";
import { getBaseUrl } from 'util'

export default {
  name: "product-detail",
  props: {
    productId: {
      type: String,
      default: ''
    },
    customerType: {
      type: String,
      default: 'terminal'
    }
  },
  components: {
    'bm-layout': Layout,
    'bm-scroll-view': ScrollView,
  },
  data() {
    return {
      swiperData: [],
      productDetailImages: [],
      mainImage: "",

      dialgeShow: false,
      dialogType: "car",
      totalIntegral: 0,
      number: 1,
      imgPath: getBaseUrl(),
      productDetail: {},
    };
  },
  // onLoad(options) {
  //   console.log(options)
  //   const { id } = options;
  //   this.getProductDetail(id);
  // },
  created() {},
  mounted() {
    this.$nextTick(() => {
      this.getProductDetail(this.productId);
    }) 
  },
  methods: {
    // 获取积分商品详情
    async getProductDetail(id) {
      const response = await request.get(mall.GET_GOODS_DETAIL, { id });
      if (response) {
        this.productDetail = response;
        const { goodsCarouselView, goodsDetailedView, goodsListView } =
          response;

        this.swiperData = goodsCarouselView.map((img) => {
          return {
            ...img,
            url: `${this.imgPath}/crm-venus/v1/venus/images/${img.fileCode}.id`,
          };
        });
        this.productDetailImages = goodsDetailedView.map((img) => {
          return {
            ...img,
            url: `${this.imgPath}/crm-venus/v1/venus/images/${img.fileCode}.id`,
          };
        });
        if (goodsListView && goodsListView.length) {
          const fileCode = goodsListView[0].fileCode;
          this.mainImage = `${this.imgPath}/crm-venus/v1/venus/images/${fileCode}.id`;
        }
      }
    },
    // 购物车数量处理
    handleCarNum(act) {
      if (act === "add") {
        this.number++;
      } else {
        if (this.number > 1) {
          this.number--;
        } else {
          Taro.showToast({
            title: "数量不能小于1",
            icon: "none",
            duration: 2000,
          });
          this.number = 1;
        }
      }
    },
    // 数量输入
    handleNumInput(e, item) {
      const num = e.detail.value;
      if (Number(num) > 0) {
        this.number = Number(num);
      } else {
        Taro.showToast({
          title: "数量不能小于1",
          icon: "none",
          duration: 2000,
        });
        this.number = 1;
      }
    },

    // 兑换事件
    handleShowDialog(types) {
      this.dialogType = types;
      this.dialgeShow = true;
    },
    // 点击了弹窗按钮
    handleDialogConfirm() {
      if (this.dialogType === "car") {
        this.$store.commit("addCart", {
          ...this.productDetail,
          quantity: this.number,
        });
      } else {
        // 如果是 立即兑换，也需要先将商品信息加入到购物车列表中，
        // 后端 是从 购物车列表中 获取即将兑换的商品数据
        this.$store.commit("addCart", {
          ...this.productDetail,
          quantity: this.number,
          hidenToast: true
        });
        this.$store.commit("setCashImmediatelyGoods", [
          {
            ...this.productDetail,
            totalIntegral: this.number * Number(this.productDetail.goodsPrice),
            quantity: this.number,
          },
        ]);
        // 去结算
        Taro.navigateTo({
          url:
            "/views/integral-goods/product-confirm/index?type=immediately"
        });
      }
      this.dialgeShow = false
    },
  },
};
</script>
