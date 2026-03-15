<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:51:23
 * @Description: 红包明细
-->
<template>
  <bm-layout title="红包明细" :header="true">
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
import { wallet } from "@/api";
import { setPrecision } from "@/utils/common";
import "./index.scss";

export default {
  name: "Detail",
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;

    return {
      url: `${wallet.LIST}`,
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
          field: "yearAndMonth",
          value: str,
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
              value: "1",
            },
            {
              label: "支出",
              value: "2",
            },
          ],
        },
      ],
      rule: {
        icon: (item, index) => {
          return item.type == 1
            ? process.env.IMAGES_BASE_URL + "/incoming.svg"
            : process.env.IMAGES_BASE_URL + "/fuzhai.svg";
        },
        amount: (item, index) => {
          return item.type == 1? `+${item.amount}` : `-${item.amount}`;
        },
        title: (item, index) => {
          return item.rebateType || item.triggerAction;
        },
        time: "createTime",
        balance: (item, index) => {
          return `红包余额 ${item.balance}`;
        },
      },
    };
  },
};
</script>
