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
          @tap="(e) => handleOnClick(icons.path)"
        >
          <view :class="icons.className"></view>
          <view class="link-text">{{ icons.label }}</view>
          <view
            class="badge-num"
            v-if="icons.label === '我的协议' && app.agreements.badgeNum"
          >{{ app.agreements.badgeNum }}</view>
          <!-- <view
            class="badge-num"
            v-if="icons.label === '资源签收' && app.agreements.resourNum"
          >{{ app.agreements.resourNum }}</view> -->
        </view>
      </view>
      <!-- 收益管理 -->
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
            v-if="icons.value || icons.value == 0"
            >{{ icons.value }}</view
          >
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
import { home, agreement, integrals } from "@/api";
const { Get_Curren, Get_Red_Packet, Get_Coupon } = integrals; // 资源签收列表
import { mapState } from "vuex";
import { setPrecision } from "@/utils/common";
import "./index.scss";
import { getOpenId } from "@/utils/common";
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
              label: "扫码入库",
              path: "/views/scan/home/index",
            },
            {
              className: "scanout",
              label: "扫码出库",
              path: "/views/channel/index",
            },
            {
              className: "deal",
              label: "我的协议",
              path: "/views/agreement/index",
            },
            {
              className: "cost",
              label: "费用审核",
              path: "/views/cost/verify/index",
            },
            {
              className: "resources",
              label: "资源签收",
              path: "",
            },
            // {
            //   className: "account",
            //   label: "充值账户管理",
            //   path: "",
            // },
            {
              className: "activity",
              label: "活动管理",
              path: "",
            },
            // {
            //   className: "terminal",
            //   label: "终端管理",
            //   path: "",
            // },
            // {
            //   className: "replenishment",
            //   label: "核销补货",
            //   path: "",
            // },
          ],
        },
        {
          name: "earnings",
          title: "收益管理",
          earnings: [
            {
              className: "integral",
              key: "integral",
              label: "积分",
              value: 0,
              path: "/views/integrals/index",
            },
            {
              className: "red-packet",
              key: "redpacket",
              label: "红包",
              value: "0",
              path: "/views/wallet/index",
            },
            {
              className: "cost",
              key: "cost",
              label: "费用",
              value: "0.00",
              path: "/views/cost/index",
            },
            {
              className: "coupon",
              key: "coupon",
              label: "卡券",
              value: "0",
              path: "/views/coupon/index",
            },
          ],
        },
        {
          name: "integral",
          title: "积分兑换专区",
          data: [],
        },
      ],
      visible: false,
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
        this.formatSummaryData(_newV)
      },
      deep: true
    }
  },
  mounted() {
    this.getGoodList();
  },
  methods: {
    // 更新首页统计数据
    formatSummaryData(data) {
      const summary = this.options[1].earnings
      summary.forEach(e => {
        e.value = data[e.key]
      })
    },
    async getGoodList() {
      // 获取购物车数据
      this.$store.commit("getIndexGoodsList", { page: 1, size: 6, customerType: 'dealer' });
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      let path = "/views/integral-goods/mall/index";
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
      setTimeout(() => {
        this.$store.commit("addCart", item);
      }, 1000);
    },
    async handleOnClick(path) {
      this.$store.commit("clearScanResults");
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index" || path === "/views/channel/index") {
          // 判断是否签署协议
          // const isSign = await request.get(agreement.SIGN_SING);
          const isSign = true;
          if (isSign) {
            this.$store.commit("clearScanResults");
            // Taro.navigateTo({
            //   url: path,
            // });
            Taro.setStorageSync("isEndScan", true);
            if (process.env.TARO_ENV === "weapp") {
              Taro.navigateTo({
                url: path,
              });
            } else {
              if (path === "/views/scan/index") {
                window.location.href = `${window.location.origin}/dealer/scan`;
              } else {
                Taro.navigateTo({
                  url: path,
                });
              }
            }
            this.visible = false;
          } else {
            this.visible = true;
          }
          return;
        }
        // if (path === "/views/wallet/index") {
        //   getOpenId({ path: "/dealer/wallet" });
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
