<!--
 * @Author: chenlei
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-12 15:27:10
 * @Description:
-->
<template>
  <view class="layout-top">
    <view class="content">
      <view class="content-item1" @tap="() => goPage(1)">
        兑换记录<bm-icon type="bm-right-line" />
      </view>
      <view class="content-item2" @tap="() => goPage(2)">
        {{ app.mallInfos.integrals.num }}
      </view>
      <view class="content-item3"> 剩余积分 </view>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { integral } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
export default {
  name: "LayoutTop",
  computed: mapState({
    app: (state) => state.app,
  }),
  created() {
    this.getData();
  },
  methods: {
    goPage(type) {
      if (type == 1) {
        Taro.navigateTo({
          url: "/views/integralRecord/index",
        });
      }
      if (type == 2) {
        Taro.navigateTo({
          url: "/views/integrals/index",
        });
      }
    },
    async getData() {
      const res = await request.get(integral.GET_BALANCE);
      this.$store.commit("setMallInfos", {
        integrals:
          res && res !== true ? { ...res, num: res.balance ?? 0 } : { num: 0 },
      });
    },
  },
};
</script>
