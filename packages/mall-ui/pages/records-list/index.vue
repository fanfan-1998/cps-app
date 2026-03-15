<!--
 * @Author: Tang Hao
 * @Date: 2023-12-04 15:32:58
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 17:53:10
 * @Description: 
-->
<template>
  <bm-layout title="兑换记录" :header="true">
    <div class="mall-records-page">
      <bm-scroll-view
        :class="{'c-filter': customerType == 'consumer'}"
        ref="scrollView"
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
      >
        <template v-slot="{ data }">
          <List 
            @refreshList="handleRefresh" 
            :customerType="customerType"
            :data="data"></List>
        </template>
      </bm-scroll-view>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import List from './list'
import { mall } from '../../main'
import "./index.scss";
import {
  Layout,
  ScrollView
} from "bm-ui/components";

export default {
  name: "records",
  components: {
    List,
    'bm-layout': Layout,
    'bm-scroll-view': ScrollView,
  },
  props: {
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  created() {
    const user = Taro.getStorageSync("userInfo");
    this.params.customerCode = user.participatorCode;
  },
  data() {
    return {
      url: mall.CASH_ORDER_RECORD,
      params: {
        orderStatus: '',
        customerCode: ''
      },
      filter: [
        {
          trigger: "tag",
          field: "orderStatus",
          value: "",
          options: [
            {
              label: "全部",
              value: "",
            },
            {
              label: "待发货",
              value: "1",
            },
            {
              label: "待收货",
              value: "2",
            },
            {
              label: "已完成",
              value: "3",
            },
          ],
        },
      ],
      
    };
  },
  methods: {
    // 刷新列表
    handleRefresh() {
      this.$refs.scrollView.getList({current: 1, page: 1})
    }
  }
};
</script>
