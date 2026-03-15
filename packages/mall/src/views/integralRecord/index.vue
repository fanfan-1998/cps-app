<!--
 * @Author: 程新智
 * @Date: 2021-09-14 16:38:41
 * @LastEditTime: 2021-11-17 14:24:56
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\mall\src\views\integralRecord\index.vue
-->
<template>
  <bm-layout title="积分兑换记录">
    <bm-scroll-view
      :data-source-url="url"
      :default-params="params"
      :filter="filter"
      :control-params="value"
    >
      <template v-slot="{ data }">
        <!-- {{ data }} -->
        <list :goods-data="data" />
      </template>
    </bm-scroll-view>
  </bm-layout>
</template>

<script>
import "./index.scss";
import list from "./list/index";
import { integral } from "@/api";
import Taro from "@tarojs/taro";

export default {
  components: {
    list,
  },
  data() {
    return {
      url: integral.GET_INTEGRALRECORD,
      params: {
        status: "",
      },
      value: { tagValue: "" },
      filter: [
        {
          trigger: "tag",
          field: "status",
          value: "",
          options: [
            {
              label: "全部",
              value: "",
            },
            {
              label: "待发货",
              value: "0",
            },
            {
              label: "待收货",
              value: "1",
            },
            {
              label: "已完成",
              value: "2",
            },
          ],
        },
      ],
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    if (params && typeof params.status !== "undefined") {
      this.value = {
        tagValue: params.status,
      };
    }
  },
};
</script>
