<!--
 * @Author: chenlei
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-26 13:13:10
 * @Description:
-->
<template>
  <div class="layout-content">
    <div v-for="option in options" :key="option.name">
      <showcase-list :config="{ ...option }" />
    </div>
  </div>
</template>

<script>
import ShowcaseList from "../showcase-list/index.vue";
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss";
import { home } from "@/api";
import { setPrecision } from "@/utils/common";

const img1 = ""; // 默认图

export default {
  name: "LayoutContent",
  components: {
    "showcase-list": ShowcaseList,
  },
  props: {
    isRequest: {
      type: Boolean,
      default: false,
    },
    isRefresh: {
      type: Boolean,
      default: false,
    },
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
              path: "/views/scan/index",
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
          ],
        },
        {
          name: "profit",
          title: "收益管理",
          actions: [
            {
              label: "积分",
              value: 0,
              path: "/views/integrals/index",
            },
            {
              label: "红包",
              value: '0.00',
              path: "/views/wallet/index",
            },
            {
              label: "费用",
              value: '0.00',
              path: "/views/cost/index",
            },
          ],
        },
        {
          name: "integral",
          title: "积分兑换专区",
          data: [],
        },
      ],
    };
  },
  watch: {
    isRequest(val) {
      this.getSummaryData();
    },
    isRefresh(val, old) {
      this.getSummaryData();
    },
  },
  mounted: function () {
    this.getSummaryData();
    // this.getGoodList();
  },
  methods: {
    // 获取汇总数据
    async getSummaryData() {
      const _this = this;
      // const _parmas = {
      //   loginUserToken: Taro.getStorageSync("userInfo").loginUserToken,
      // };
      if (this.isRequest) {
        const res = await request.get(home.SUMMARY);
        if (res && res !== true) {
          const data = res.rewardTypeStatisticsVos;
          const index = this.options.findIndex((a) => a.name === "profit");
          let summaryData = this.options[index].actions;
          summaryData.forEach((a, index) => {
            data.forEach((b) => {
              if (b.name === a.label) {
                const value = b.balance || 0;
                summaryData[index].value =
                  a.label === "积分" ? value : setPrecision(value);
                a.label === "积分" &&
                  _this.$store.commit("setMallInfos", {
                    integrals: { num: value },
                  });
              }
            });
          });
          this.options[index].actions = summaryData;
        }
      }
    },
    async getGoodList() {
      const res = await request.get(home.GOOODS_LIST, { page: 1, size: 4 });
      const data =
        res && res !== true
          ? res.records.map((v) => {
            return {
              ...v,
              title: v.name,
              imagePath: v.pictureForList || img1,
              integral: v.price || 0,
            };
          })
          : [];
      this.options[2].data = data;
    },
  },
};
</script>
