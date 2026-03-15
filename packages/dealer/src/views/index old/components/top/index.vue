<!--
 * @Author: chenlei
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-08 15:44:08
 * @Description:
-->
<template>
  <div class="layout-top">
    <div>
      <div class="header" :style="style" />
      <div class="top-account">
        <div class="content-box">
          <div class="box">
            <bm-icon type="bm-a-mendian1x" />
            <view class="sp1">
              <!-- {{ currentTerminal.customerName }} -->
              {{ currentTerminal }}
            </view>
            <view
              v-if="terminalList.length > 1"
              class="sp2"
              @tap="switchTerminal"
            >
              切换门店
            </view>
          </div>
          <view class="feedback" @tap="goPage">
            意见反馈
            <bm-icon type="bm-feedback" />
          </view>
        </div>
      </div>
    </div>
    <!-- :current="current" -->
    <div class="top-content">
      <swiper
        :class="`test-h ${getSwiperName}`"
        :duration="duration"
        :interval="interval"
        :circular="isCircular"
        :autoplay="isAutoplay"
        @change="onChangeSwiper"
      >
        <swiper-item
          v-for="(item, idx) in contents"
          :key="idx"
          class="swiper-slide"
        >
          <view class="content-item">
            <view class="store-title">
              <view class="title">扫码数据统计</view>
              <view class="scan" @tap="() => goPage(1)">
                扫码记录<bm-icon type="bm-right-line" />
              </view>
            </view>
            <bm-radio-button-group
              :value="time"
              type="secondary"
              size="small"
              :options="timelist"
              :on-change="handleTimeChange"
            />
            <top-chart
              :isSingel="isSingel"
              :summary-data="summaryData"
              :data="item.data"
            />
          </view>
        </swiper-item>
      </swiper>
    </div>
    <at-action-sheet
      cancel-text="取消"
      :is-opened="isOpen"
      :on-cancel="switchTerminal"
    >
      <at-action-sheet-item
        v-for="terminal in terminalList"
        :key="terminal.terminalCode"
        :on-click="() => handleSwitchTerminal(terminal)"
      >
        {{ terminal.terminalName }}
      </at-action-sheet-item>
    </at-action-sheet>
  </div>
</template>

<script>
import TopChart from "../chart/index.vue";
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { home } from "@/api";
import { isEmpty } from "@/utils/common";
import "./index.scss";

export default {
  name: "LayoutTop",
  components: {
    "top-chart": TopChart,
  },
  props: {
    isRequest: {
      type: Boolean,
      default: false,
    },
  },
  data: function () {
    return {
      time: "year",
      timelist: [
        {
          label: "月度",
          value: "month",
        },
        {
          label: "年度",
          value: "year",
        },
      ],
      isOpen: false,
      // currentTerminal: this.$store.state.dealerVoItem,
      currentTerminal: this.$store.state.userInfo.customerName,
      terminalList: [],
      style: {},
      contents: [{
        data: [
          {
            title: "合规商品入库数",
            className: "bm-color-blue",
            standardBox: 100,
            standardBottle: 3,
            field: 'name1'
          },
          {
            title: "合规商品出库数",
            className: "bm-color-red",
            standardBox: 100,
            standardBottle: 3,
            field: 'name2'
          }
        ]
      }],
      current: 0,
      duration: 500,
      interval: 2000,
      isCircular: false,
      isAutoplay: false,
      summaryData: {
        standardBottle: 0,//盒
        standardBox: 0//箱
      },
      isSingel: false
    };
  },
  watch: {
    isRequest(val) {
      this.getRequest();
    },
  },
  computed: {
    getSwiperName() {
      let name = ''
      if (process.env.TARO_ENV === "weapp") {
        name = 'weapp-h'
      }
      return this.contents.length > 1 ? `${name}` : `swiper-pagination-none ${name}`;
    },
  },
  created() {
    this.getRequest();
  },
  mounted() {
    Taro.getSystemInfo({
      success: (res) => {
        const { statusBarHeight } = res;
        const height = process.env.TARO_ENV === "weapp" ? statusBarHeight + 20 : statusBarHeight
        this.style = { height: height + "px" };
      },
    });
  },
  methods: {
    onChangeSwiper(e) {
      console.log("??????", e);
    },
    getRequest() {
      if (this.isRequest) {
        const userInfo = Taro.getStorageSync("userInfo") || {};
        this.terminalList = userInfo.terminalVoList || [];
        // 设置默认当前终端
        this.currentTerminal = this.terminalList.find(v => v.customerCode === userInfo.customerCode) || {};
        if (Object.keys(this.$store.state.dealerVoItem).length !== 0) {
          this.currentTerminal = this.$store.state.dealerVoItem || {};
        }
        this.$store.commit("setTerminalVoItem", this.currentTerminal);
        // 当前终端
        if (this.currentTerminal && this.currentTerminal.customerCode) {
          this.getScanData({
            dateType: "year",
          });
        }
      }
    },
    async getScanData(params) {
      const res = await request.get(home.SCAN_SUMMARY, params)
      if (res && res !== true) {
        this.summaryData = {
          standardBottle: res.standardBottle || '0',
          standardBox: res.standardBox || '0'
        }
        if (!res.standardBottle) {
          this.isSingel = true
        }
      }
      // let res = await request.get(home.SCAN_SUMMARY, params);
      // if (!isEmpty(res)) {
      //   this.contents = res.map((v, i) => ({
      //     title: v.agreeName,
      //     scanTarget: {
      //       ...v
      //     },
      //     canvasId: {
      //       name1: `top-chart${i}`,
      //       name2: `top-chart-inner${i}`,
      //     }
      //   }));
      // } else {
      //   this.contents = [
      //     {
      //       canvasId: {
      //         name1: `top-chart0`,
      //         name2: `top-chart-inner0`,
      //       },
      //     },
      //   ];
      // }
    },
    handleTimeChange(value) {
      this.time = value;
      this.getScanData({
        dateType: value,
      });
    },
    async handleSwitchTerminal(terminal) {
      this.$store.commit("setTerminalVoItem", terminal);
      this.currentTerminal = terminal;
      const res = await request.post(home.SWITCHTERMINAL, {
        terminalCode: terminal.terminalCode,
      });
      if (res) {
        this.$emit("change");
        this.getScanData({ dateType: this.time });
      }
      this.switchTerminal();
    },
    switchTerminal() {
      this.isOpen = !this.isOpen;
    },
    goPage(type) {
      let url = '/views/feedback/index';
      if (type === 1) {
        url = "/views/scanrecord/index"
      }
      Taro.navigateTo({
        url,
      });
    },
  },
};
</script>
