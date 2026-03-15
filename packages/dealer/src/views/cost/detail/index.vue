<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-23 11:20:08
 * @Description:
-->
<template>
  <bm-layout title="费用明细" :header="true">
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
import { cost } from "@/api";
import Taro from "@tarojs/taro";
// import WalletList from "./list/index.vue";
import { setPrecision } from "@/utils/common";
import "./index.scss"

export default {
  name: 'CostDetail',
  // components: {
  //   'wallet-list': WalletList
  // },
  data() {
    let date = new Date();
    let year = date .getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month >9 ?'':'0'}${month}`;

    return {
      url: `${cost.DETAIL_LIST}`,
      params: {
        yearAndMonth: str,
        participatorType:"1",
        // participatorCode: "CD00001",
        type: '',
        page: 1,
        size: 10,
        participatorCode:Taro.getStorageSync('userInfo').customerCode,
      },
      filter: [
        {
          type: "bm-picker",
          trigger: 'change',
          value: str,
          field: "yearAndMonth",
          props: {
            mode: "date",
            fields: "month"
          }

        },
        {
          trigger: "tag",
          field: "type",
          value: "",
          options: [
            {
              label:"全部",
              value: ""
            },
            {
              label:"收入",
              value: "1"
            },
            {
              label:"支出",
              value: "2"
            }
          ]
        }
      ],
      rule: {
        type: (item) => { // 收入或者支出
          return item.inOrOut
        },
        icon: (item, index) => {
          return item.inOrOut == 1
            ? process.env.IMAGES_BASE_URL + "/fee-incoming.svg"
            : process.env.IMAGES_BASE_URL + "/fee-payout.svg";
        },
        amount: (item, index) => {
          return item.inOrOut == 1 ? `+${item.amount}` : item.amount;
        },
        title: (item, index) => {
          return item.rebateType || item.triggerAction;
        },
        time: "createTime",
        balance: (item, index) => {
          return `费用余额 ${item.balance}`;
        },
      },
      data: []
    }
  }
}

</script>
