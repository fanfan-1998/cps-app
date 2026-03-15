<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-26 19:42:01
 * @Description: 积分明细
-->
<template>
  <bm-layout class="integraldetails-wrapper" title="积分明细" :header="true">
    <view class="integraldetails-box">
      <view class="header">
        <view class="num">{{ app.mallInfos.integrals.num }}</view>
        <view class="text">剩余积分</view>
      </view>
      <view class="content">
        <bm-scroll-view
          :data-source-url="url"
          :default-params="params"
          :filter="filter"
        >
          <template v-slot="{ data }">
            <integral-list :config="getData(data)" />
          </template>
        </bm-scroll-view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
// import Taro from "@tarojs/taro";
// import request from "@/utils/request.ts";
import "./index.scss";
import IntegralList from "./components/list/index.vue";
import { turntable } from "@/api/index";
import { mapState } from "vuex";
export default {
  name: "Integraldetails",
  components: {
    "integral-list": IntegralList,
  },
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;
    return {
      url: turntable.INTEGRAL_DETAILS,
      params: {
        classId: "",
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
          field: "classId",
          value: "",
          options: [
            { label: "全部", value: "" },
            { label: "收入", value: "1" },
            { label: "支出", value: "2" },
          ],
        },
      ],
    };
  },
  computed: mapState({
    app: (state) => state.app
  }),
  onHide(res) {
    console.log("onHide监听页面隐藏", res);
  },
  methods: {
    getData(data) {
      const newData = data || [];
      return {
        name: "integral",
        path: `/views/details/index`,
        data: newData,
      };
    },
  },
};
</script>
