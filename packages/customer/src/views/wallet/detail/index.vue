<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:48:41
 * @Description: 红包明细
-->
<template>
  <bm-layout title="红包明细" :header="true" :onBack="onBack">
    <div class="detail">
      <bm-scroll-view
        ref="scrollView"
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
import Taro from "@tarojs/taro";
import { wallet } from "@/api";
import "./index.scss";
import request from "@/utils/request.ts";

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
          return item.type == 1 ? `+${item.amount}` : `-${item.amount}`;
        },
        title: (item, index) => {
          return item.rebateType || item.triggerAction;
        },
        time: "createTime",
        balance: (item, index) => {
          return `红包余额 ${item.balance}`;
        },
        // button: (item, index) => {
        //   return item.cashStatus == '2' || item.cashStatus == '4'
        // },
        // buttonConfig: {
        //   name: '补发',
        //   event: (item, rule) => this.handleRepush(item, rule)
        // }

      },
    };
  },
  methods: {
    handleRepush(item, rule) {
      Taro.showLoading({
        title: "加载中...",
        mask: true
      })
      request.post(wallet.RESEND_REDPACKET, {
        recodeCode: item.code || ''
      }).then(response => {
        Taro.hideLoading()
        this.$refs.scrollView.reload(this.params)
      }).catch(err => {
        const { message } = err.data
        Taro.hideLoading()
        Taro.showToast({
          title: message,
          icon: "none",
          duration: 3000
        });
        this.$refs.scrollView.reload(this.params)
      })
    },
    onBack() {
      Taro.navigateBack({
        fail:() => {
          Taro.redirectTo({
            url: '/views/wallet/index'
          })
        }
      })
    }
  }
};
</script>
