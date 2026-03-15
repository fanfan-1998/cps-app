<!--
 * @Author: chenlei
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 19:15:58
-->
<template>
  <bm-layout title="意见反馈" :header="true">
    <view class="feedback-wrapper">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"

      >
        <template v-slot="{ data }">
          <feedback-list :config="getData(data)" />
        </template>
      </bm-scroll-view>
    </view>
    <view class="bm-footer-button-fixed">
      <view :class="`bm-button bm-button-linear`" @tap="goPage">
        新增意见反馈
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import { home } from "@/api";
import "./index.scss";
import { mapState } from "vuex";
import FeedbackList from "./components/list/index.vue";

export default {
  name: "Feedback",
  components: { "feedback-list": FeedbackList },
  data() {
    return {
      url: home.FEEDBACK_GET,
      params: {
        status: ''
      },
      filter: [
        {
          trigger: "tag",
          field: "status",
          value: "1",
          options: [],
        },
      ],
      statusData: []
    };
  },
  computed: mapState({}),
  created() {
    this.getDictData();
  },
  mounted: function () {},
  methods: {
    getColorType(value) {
      let color;
      switch (value) {
        case "no_deal_with":
        case "deal_with_ing":
          color = "red";
          break;
        case "deal_with":
          color = "base";
          break;
      }
      return `bm-color-${color}`;
    },
    async getDictData() {
      const res = await this.$store.dispatch("dict/getDictData", {
        dictTypeCode: "cps_feedback_status",
      });
      this.statusData = res.map((v) => {
        return {
          ...v,
          colorType: this.getColorType(v.value),
        };
      });
      this.filter[0].options = [{label: '全部', value: ''}, ...this.statusData.filter(v => v.value !== 'deal_with_ing')]
    },
    getData(data) {
      const newData = data || []
      newData.forEach((item) => {
        const statusDataitem = this.statusData.find(
          (v) => v.value == item.handleStatus
        ) || {};
        item.colorType = statusDataitem.colorType;
        item.statusName = statusDataitem.label;
        return item;
      });
      return {
        name: "integral",
        path: `/views/feedback/detail/index`,
        data: newData,
      };
    },
    goPage() {
      this.$store.commit("initFeedbackForm");
      Taro.navigateTo({
        url: '/views/feedback/detail/index',
      });
    }
  },
};
</script>
