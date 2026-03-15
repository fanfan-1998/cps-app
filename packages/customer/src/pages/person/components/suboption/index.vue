<!--
 * @Author: Tang Hao
 * @Date: 2023-05-22 09:33:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-10 10:58:46
 * @Description: 
-->
<template>
  <view class="suboption-box">
    <view v-for="(item, index) in suboptionList" :key="index">
      <view class="suboption-item" @tap="(e) => handleOnClick(item.path, e)">
        <view class="item-left">
          <view :class="item.className"></view>
          <view class="item-title">
            {{ item.label }}
          </view>
        </view>
        <view class="item-right">
          <view class="arrow"></view>
        </view>

      </view>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss"
export default {
  name: "LayoutTop",
  components: {},
  props: {
  },
  data() {
    return {
      suboptionList: [

        // 2023-6-1 隐藏功能
        // {
        //   className: 'collect',
        //   label: "我的收藏",
        //   // path: "/views/integrals/index",
        // },
        // {
        //   className: 'address',
        //   label: "我的地址",
        //   // path: "/views/wallet/index",
        // },
        // {
          // className: 'integral',
          // label: "积分抽奖活动",
          // path: "/views/cost/index",
        // },
        // {
        //   className: 'collect',
        //   label: "红包抽奖活动",
        //   path: "/views/activity/redpacket/index",
        // },
        // {
        //   className: 'integral',
        //   label: "转盘抽奖活动",
        //   path: "/views/activity/turntable/index",
        // },
        // {
        //   className: 'integral',
        //   label: "九宫格抽奖活动",
        //   path: "/views/activity/luckydraw/index",
        // },
        {
          className: 'expense',
          label: "扫码记录",
          path: "/views/scanlist/index",
        },
        {
          className: 'integral',
          label: "积分兑换记录",
          path: "/views/integral-goods/records/index",
        },
      ]
    }
  },

  methods: {

    // 跳转页面
    async handleOnClick(path, e) {
      e.stopPropagation();
      if (typeof path !== "undefined" && path !== "") {
        Taro.navigateTo({
          url: path,
        });
      }
    },
  }
}
</script>
