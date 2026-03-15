<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 11:01:53
 * @Description: 红包明细
-->
<template>
  <bm-layout title="红包明细" :header="true">
    <div class="detail">
      <bm-scroll-view
        ref="scrollView"
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
        :autoGetList="false"
        :sumRequest="isSumPage"
        @getSumData="getSumData"
      >
        <template v-slot="{ data }">
          <bm-scroll-view-detail-simple
            :showSum="isSumPage"
            :sumData="sumData"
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
import "./index.scss";

export default {
  name: "Detail",
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;

    return {
      url: '',
      params: {
        yearAndMonth: str,
        type: "",
        page: 1,
        size: 10,
        rewardMethodFlag: '',
        cycleStartDate: '',
        cycleEndDate: '',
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
          return item.rebateType || item.triggerAction || item.description;
        },
        time: (item, index) => {
          return item.createTime || item.createDate;
        },
        balance: (item, index) => {
          // return item.createTime ? `红包余额 ${item.balance}` : ''; // 如果是统计数据则 不显示
        },
      },
      // 是否统计项进入的红包明细
      isSumPage: false,
      // 红包统计数据
      sumData: {
        totalAmount: 0,
        amount: 0
      }
    };
  },
  onLoad(option) {
    // 统计项进入的页面
    const {type,rewardMethodFlag,cycleStartDate,cycleEndDate} = option
    console.log(option)
    this.isSumPage = type === 'sum'
    if (this.isSumPage) {
      this.url = wallet.GET_SUM_DETAIL
      this.params.yearAndMonth = ''
      this.params.rewardMethodFlag = rewardMethodFlag
      this.params.cycleStartDate = cycleStartDate
      this.params.cycleEndDate = cycleEndDate
      this.filter = [this.filter[1]]
    } else {
      this.url = wallet.LIST
    }
    this.$nextTick(() => {
      this.$refs.scrollView.getList(this.params)
    })
  },
  methods: {
    getSumData(data) {
      console.log(data, 'getSumData')
      this.sumData = {
        totalAmount: data.totalAmount,
        amount: data.amount,
      }
    }
  }
};
</script>
