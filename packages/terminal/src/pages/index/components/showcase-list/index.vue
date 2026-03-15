<!--
 * @Author: Tang Hao
 * @Date: 2023-05-17 10:40:42
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 14:42:19
 * @Description:
-->
<template>
  <div>
    <view class="showcase-box" v-for="(item, index) in options" :key="index">
      <!-- 日常任务 -->
      <view class="title">
        <view class="title-text">{{ item.title }}</view>
        <view
          class="title-more"
          v-if="item.name === 'integral'"
          @tap="() => goPage(1)"
        >
          更多积分商品<bm-icon type="bm-right-line" />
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
          <view
            class="badge-num"
            v-if="icons.label === '我的协议' && app.agreements.badgeNum"
            >{{ app.agreements.badgeNum }}
          </view>
          <view
            class="badge-num"
            v-if="icons.label === '资源签收' && app.agreements.resourNum"
            >{{ app.agreements.resourNum }}
          </view>
        </view>
      </view>
      <!-- 收益管理 -->
<!--      <view class="link-list" v-if="item.name === 'earnings'">-->
<!--        <view-->
<!--          class="link-item-earnings"-->
<!--          v-for="(icons, i) in item.earnings"-->
<!--          :key="i"-->
<!--          @tap="(e) => handleOnClick(icons.path, e)"-->
<!--        >-->
<!--          <view :class="icons.className"></view>-->
<!--          <view-->
<!--            class="earnings-number"-->
<!--            v-if="icons.value || icons.value == 0"-->
<!--            >{{ icons.value }}</view-->
<!--          >-->
<!--          <view class="link-text">{{ icons.label }}</view>-->
<!--          <view-->
<!--            class="badge-num"-->
<!--            v-if="icons.label === '我的协议' && app.agreements.badgeNum"-->
<!--            >{{ app.agreements.badgeNum }}-->
<!--          </view>-->
<!--          <view-->
<!--            class="badge-num"-->
<!--            v-if="icons.label === '资源签收' && app.agreements.resourNum"-->
<!--            >{{ app.agreements.resourNum }}-->
<!--          </view>-->
<!--        </view>-->
<!--      </view>-->
      <!-- 积分兑换 -->
      <IntegralGoodsList
        v-if="item.name === 'integral'"
        :integral-goods="indexGoodsList"
        ></IntegralGoodsList>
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
import { mall, agreement, integrals, scan, wallet } from "@/api";
const { Get_Curren, Get_Red_Packet, Get_Coupon } = integrals; // 资源签收列表
import { mapState } from "vuex";
import "./index.scss";
import { getOpenId, getBaseUrl } from "@/utils/common";
import { IntegralGoodsList } from 'mall-ui'

export default {
  name: "showcase-list",
  components: {
    IntegralGoodsList
  },
  data() {
    return {
      options: [
        {
          name: "task",
          title: "日常任务",
          actions: [
            {
              className: "scan",
              // label: "商品入库",
              label: "开箱扫码",
              path: "/views/scan-new/home/index",
            },
            {
              className: "exhibit",
              label: "陈列管理",
              path: "/views/goodsdisplay/index",
            },
            {
              className: "deal",
              label: "协议管理",
              path: "/views/agreement/index",
            },
            {
              className: "resources",
              label: "签收任务",
              path: "/views/resources/index",
            },
            {
              className: "activity",
              label: "活动管理",
              path: "",
            },
            // {
            //   className: "customer",
            //   label: "客户管理",
            //   path: ""
            // },
            // {
            //   className: "verification",
            //   label: "盖码核销",
            //   path: ""
            // },
            {
              className: "payment",
              label: "资源兑付",
              path: "/views/resource-payment/index",
            },
            {
              className: "expense",
              label: "扫码记录",
              path: "/views/scan-list/index",
            },{
              className: "expense",
              label: "兑奖记录",
              path: "/views/redeem-prizes/record-list/index",
            },{
              className: "expense",
              label: "库存记录",
              path: "/views/inventory/index",
            },
          ],
        },
        // {
        //   name: "earnings",
        //   title: "收益管理",
        //   earnings: [
        //     {
        //       className: "integral",
        //       key: "integral",
        //       label: "积分",
        //       value: 0,
        //       path: "/views/integrals/index",
        //     },
        //     {
        //       className: "red-packet",
        //       key: "redpacket",
        //       label: "红包",
        //       value: "0",
        //       path: "/views/wallet/index",
        //     },
        //     {
        //       className: "cost",
        //       key: "cost",
        //       label: "费用",
        //       value: "0.00",
        //       path: "/views/cost/index",
        //     },
        //     {
        //       className: "coupon",
        //       key: "coupon",
        //       label: "卡券",
        //       value: "0",
        //       path: "/views/coupon/index",
        //     },
        //   ],
        // },
        // {
        //   name: "integral",
        //   title: "积分兑换专区",
        //   data: []
        // }
      ],
      visible: false,
      // 扫码 新功能 start

    };
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
    userInfo: (state) => state.userInfo,
    app: (state) => state.app,
    indexSummaryData: (state) => state.app.indexSummaryData,
    indexGoodsList: (state) => state.cart.indexGoodsList,
  }),
  watch: {
    indexSummaryData: {
      immediate: true,
      handler(_newV, _oldV) {
        this.formatSummaryData(_newV);
      },
      deep: true,
    },
  },
  mounted: async function () {
    this.getGoodList()
  },
  methods: {
    // 更新首页统计数据
    formatSummaryData(data) {
      // const summary = this.options[1].earnings;
      // summary.forEach((e) => {
      //   e.value = data[e.key];
      // });
    },
    // 获取首页积分商城列表
    async getGoodList() {
      // 获取购物车数据
      this.$store.commit("getIndexGoodsList", { page: 1, size: 6, customerType: 'terminal' });
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      let path = "/cps/integral-goods/mall/index";
      Taro.navigateTo({
        url: path,
      });
    },
    addCart(item) {
      Taro.hideLoading()
      Taro.showToast({
        title: "添加成功",
        icon: "none",
        duration: 3000,
      });
      setTimeout(() => {
        this.$store.commit("addCart", item);
      }, 1000);
    },
    async handleOnClick(path, e) {
      e.stopPropagation();
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index") {
          // 判断是否签署协议
          const isSign = await request.get(agreement.SIGN_SING);
          // 暂时不校验签署协议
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
        if (path === "/views/wallet/index") {
          getOpenId({ path: "/terminal/wallet" });
          return;
        }
        // // 扫码
        // if (path === "/views/scan-new/index") {
        //   this.$emit('goScancode')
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
