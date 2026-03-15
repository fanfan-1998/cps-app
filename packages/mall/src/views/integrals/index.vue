<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: liyang
 * @LastEditTime: 2021-11-25 17:49:07
 * @Description:
-->
<template>
  <div>
    <div class="detail">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
      >
        <template v-slot="{ data }">
          <!-- <wallet-list
            :data="data"
          /> -->
          <bm-detailed-list :showTitle="false" :data="data" :rule="rule" />
        </template>
      </bm-scroll-view>
    </div>
  </div>
</template>

<script>
import { integral } from "@/api";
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
      url: integral.INTEGRALS_LIST,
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
      rule: [
        {
          title: "变更事件",
          field: "rebateType",
          show(item) {
            return item;
          },
        },
        {
          title: "变更额度",
          field: "amount",
          className(item, record, index) {
            return item < 0 ? "reduce" : "brand";
          },
          render(item, record, index) {
            return (item > 0 ? "+" : "") + item;
          },
        },
        { title: "当前余额", field: "balance" },
        { type: "line" },
        {
          title: "关联积分兑换单号",
          field: "triggerObject",
          show(item, record) {
            return record.rebateType === "积分商品兑换";
          },
        },
        {
          title: "所属协议模版",
          field: "templateName",
          show(item, record) {
            return ["扫码政策分利", "包量政策分利", "陈列政策分利", "消费者返利", "终端门店返利"].includes(
              record.rebateType
            );
          },
        },
        { title: "变更时间", field: "createTime" },
        { title: "变更流水号", field: "code" },
      ],
    };
  },
};
</script>
