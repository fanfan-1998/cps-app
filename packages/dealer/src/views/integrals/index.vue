<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:49:40
 * @Description:
-->
<template>
  <bm-layout title="积分明细" :header="true">
    <div class="detail">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
      >
        <template v-slot="{ data }">
          <bm-scroll-view-detail-simple
            :data="data"
            :rule="rule"
          ></bm-scroll-view-detail-simple>
        </template>
      </bm-scroll-view>
    </div>
  </bm-layout>
</template>

<script>
import { integrals } from "@/api";
// import WalletList from "./list/index.vue";

import "./index.scss";

export default {
  name: "Integrals",
  // components: {
  //   'wallet-list': WalletList
  // },
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;

    return {
      url: integrals.INTEGRALS_LIST,
      params: {
        yearAndMonth: str,
        type: "",
        page: 1,
        size: 10,
      },
      filter: [
        {
          type: "bm-picker",
          trigger: "change",
          value: str,
          field: "yearAndMonth",
          props: {
            mode: "date",
            fields: "month",
          },
        },
        {
          trigger: "tag",
          field: "type",
          value: "",
          options: [
            {
              label: "全部",
              value: "",
            },
            {
              label: "收入",
              value: "add",
            },
            {
              label: "支出",
              value: "reduce",
            },
          ],
        },
      ],
      rule: {
        type: (item) => { // 收入或者支出
          return item.amount > 0 ? '1' : '0'
        },
        icon: (item, index) => {
          return item.amount > 0
            ? process.env.IMAGES_BASE_URL + "/integral-incoming.svg"
            : process.env.IMAGES_BASE_URL + "/integral-payout.svg";
        },
        amount: (item, index) => {
          return item.amount > 0 ? `+${item.amount}` : item.amount;
        },
        title: (item, index) => {
          return item.rebateType || item.triggerAction;
        },
        time: "createTime",
        balance: (item, index) => {
          return `积分余额 ${item.balance}`;
        },
      },
    };
  },
};
</script>
