<template>
  <div>
    <view class="showcase-box" v-for="(item, index) in options" :key="index">
      <!-- 商品推荐 -->
      <!-- 主选项 -->
      <view class="link-list" v-if="item.name === 'earnings'">
        <view
          class="link-item-earnings"
          v-for="(icons, i) in item.earnings"
          :key="i"
          @tap="(e) => handleOnClick(icons.path, e)"
        >
          <view :class="icons.className"></view>
          <view
            class="earnings-number"
            >{{ indexSummaryData[icons.valueKey] }}</view
          >
          <view class="link-text">{{ icons.label }}</view>
        </view>
      </view>
      <view class="link-list" v-if="item.name === 'task'">
        <view
          class="link-item"
          v-for="(icons, i) in item.actions"
          :key="i"
          @tap="(e) => handleOnClick(icons.path, e)"
        >
          <view :class="icons.className"></view>
          <view class="link-text">{{ icons.label }}</view>
        </view>
      </view>
    </view>
    <bm-modal
      :visible="visible"
      ok-text="去签署"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="提示"
      :closable="false"
      content="您还未签署分利协议，不能进行商品扫码"
    />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { home, agreement, person, gift, scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import { getOpenId, setPrecision } from "@/utils/common";
export default {
  name: "showcase-list",
  data() {
    return {
      options: [
        {
          name: "earnings",
          title: "",
          earnings: [
            {
              className: "integral",
              label: "积分",
              value: 0,
              path: "/views/integrals/index",
              valueKey: 'integral'
            },
            {
              className: "red-packet",
              label: "红包",
              value: "0.00",
              path: "/views/wallet/index",
              valueKey: 'redpacket'
            },
            {
              className: "coupon",
              label: "卡券",
              value: "0",
              path: "/views/coupon/index",
              valueKey: 'coupon'
            },
            {
              className: "cost",
              label: "赠品",
              value: "0",
              path: "/views/gift/index",
              valueKey: 'gift'
            },
          ],
        },
        // 2023-6-1 隐藏功能
        // {
        //   name: "task",
        //   title: "日常任务",
        //   actions: [
        //     {
        //       className: "scan",
        //       label: "全部订单",
        //       // path: "/views/scan/index",
        //     },
        //     {
        //       className: "exhibit",
        //       label: "代发货",
        //       // path: "/views/goodsdisplay/index",
        //     },
        //     {
        //       className: "deal",
        //       label: "待收货",
        //       // path: "/views/agreement/index"
        //     },
        //     {
        //       className: "resources",
        //       label: "已完成",
        //       // path: "/views/resources/index"
        //     },
        //   ],
        // },
      ],
      visible: false,
    };
  },
  computed: mapState({
    indexSummaryData: (state) => state.app.indexSummaryData,
    app: (state) => state.app,
  }),
  mounted: async function () {
  },
  methods: {
    async handleOnClick(path, e) {
      e.stopPropagation();
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index") {
          // 判断是否签署协议
          const isSign = await request.get(agreement.SIGN_SING);
          if (isSign) {
            Taro.setStorageSync("isEndScan", true); // 结束扫码弹窗状态
            this.$store.commit("clearScanResults");
            if (process.env.TARO_ENV === "weapp") {
              Taro.navigateTo({
                url: path,
              });
            } else {
              window.location.href = `${window.location.origin}/terminal/scan`;
            }

            this.visible = false;
          } else {
            this.visible = true;
          }
          return;
        }
        // if (path === "/views/wallet/index") {
        //   getOpenId({ path: "/terminal/wallet" });
        //   return;
        // }
        Taro.navigateTo({
          url: path,
        });
      }
    },
    onOk() {
      Taro.navigateTo({
        url: "/views/agreement/index",
      });
    },
    onCancel() {
      this.visible = false;
    },
  },
};
</script>
