<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-17 11:38:31
 * @Description: 兑换成功
-->
<template>
  <bm-layout :visible="!(customerType == 'consumer')" title="积分商城" :header="true">
    <view class="mall-page">
      <view class="header">
        <view class="integral">
          <view> 剩余积分：{{ indexSummaryData.integral }} </view>
          <!-- 消费者端的兑换记录 在个人中心展示 这里不需要展示兑奖记录 -->
          <view class="record" v-if="customerType != 'consumer'" @tap="handleToRecord">
            兑换记录
            <view class="arrow"></view>
          </view>
        </view>

        <view class="search">
          <view class="search-content">
            <view class="search-icon"></view>
            <input
              @input="handleInput"
              :value="searchParams.goodsName"
              class="search-input"
            />
          </view>
        </view>

        <at-tabs
          :class="{'c-tabs': customerType == 'consumer'}"
          scroll
          :current="current"
          :tab-list="tabList"
          :on-click="handleClick">
        </at-tabs>
      </view>
<!--      <bm-scroll-view-->
<!--        ref="scrollView"-->
<!--        :data-source-url="url"-->
<!--        :default-params="searchParams"-->
<!--        scrollViewStyle="height:calc(100vh - 200px);"-->
<!--      >-->
<!--        <template v-slot="{ data }">-->
<!--          <view class="list">-->
<!--            <IntegralGoodsList -->
<!--              :customerType="customerType" -->
<!--              :integral-goods="data"></IntegralGoodsList>-->
<!--          </view>-->
<!--        </template>-->
<!--      </bm-scroll-view>-->
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { mapState } from "vuex";
import request from "@/utils/request"; // 这里的request 是指向的引用模块的request
import { IntegralGoodsList, mall } from '../../main'
import {
  Layout,
  ScrollView
} from "bm-ui/components";

export default {
  name: "mall",
  components: {
    'bm-layout': Layout,
    'bm-scroll-view': ScrollView,
    IntegralGoodsList
  },
  props: {
    customerType: {
      type: String,
      default: 'terminal'
    }
  },
  computed: mapState({
    indexSummaryData: (state) => state.app.indexSummaryData,
  }),
  data() {
    return {
      url: mall.GOODS_LIST,
      current: 0, //当前选择的标签页
      tabList: [],

      searchParams: {
        goodsName: "",
        page: 1,
        size: 10,
        customerType: "",
        goodsLevelCode: "",
      },
      searchTimer: null,
    };
  },
  created() {
    this.searchParams.customerType = this.customerType
    this.getProductLevel();
  },
  methods: {
    // 获取产品层级
    getProductLevel() {
      request.get(mall.PRODUCT_LEVEL).then((response) => {
        this.tabList = response.map((e) => {
          return {
            title: e.name,
            value: e.code,
          };
        });
        if (response.length) {
          this.tabList.unshift({
            title: '全部',
            value: '',
          })
        }
      });
    },
    // 兑换历史
    handleToRecord() {
      Taro.navigateTo({
        url: "/cps/integral-goods/records/index",
      });
    },
    // 切换tabs
    handleClick(value) {
      console.log(value);
      this.current = value;
      const currentTab = this.tabList[value];
      this.searchParams.goodsLevelCode = currentTab.value;
      this.$refs.scrollView.getList({
        ...this.searchParams,
      });
    },
    // 筛选输入
    handleInput(e) {
      this.searchParams.goodsName = e.detail.value;
      clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        this.$refs.scrollView.getList({
          ...this.searchParams,
        });
      }, 500);
    },
  },
};
</script>
