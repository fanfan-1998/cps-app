<!--
 * @Author: chenlei
 * @Date: 2021-08-10 10:22:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-08 15:11:50
 * @Description:
-->
<template>
  <div class="cost-list">
    <div
      v-for="item in config.data"
      :key="item.id"
      class="cost-list-item"
    >
      <div class="p1">
        <label>{{item.reason||'-'}}</label>
        <span :class="item.type === 1?'':'reduce'">{{item.type === 1?'+':'-'}}{{ item.points }}</span>
      </div>
      <!-- <div class="p2" v-if="item.policyName">
        <at-tag
          circle
          size="small"
        >
          {{ item.policyName }}
        </at-tag>
      </div> -->
      <!-- <div class="p3">
        <label>{{ item.code }}</label>
        <span></span>
      </div> -->
      <div class="p3">
        <label>{{ item.tm }}</label>
        <!-- <span>剩余积分: {{ item.balance || 0 }}</span> -->
      </div>
    </div>
  </div>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  props: {
    config: {
      type: Object,
      default: () => {
        return {
          name: "",
          path: "",
          data: [],
        };
      },
    },
  },
  methods: {
  }
};
</script>
