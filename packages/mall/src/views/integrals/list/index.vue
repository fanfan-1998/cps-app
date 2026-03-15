<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-19 16:01:37
 * @Description:
-->
<template>
  <div class="integrals-list">
    <div
      v-for="item in data"
      :key="item.id"
      class="integrals-list-item"
    >
      <div class="p1">
        <label>
          <div v-if="item.rebateType">{{ item.rebateType }}</div>
          <div>{{ item.changeReason }}</div>
        </label>
        <span :class="item.amount < 0?'reduce':''">
          {{item.amount > 0 ?'+':''}}{{ item.amount }}</span>
      </div>
      <div class="p2">
        <at-tag
          v-if="item.policyName"
          circle
          size="small"
        >
          {{ item.policyName }}
        </at-tag>
      </div>
      <div class="p3">
        <label>{{ item.code }}</label>
        <span></span>
      </div>
      <div class="p3">
        <label>{{ item.createTime  }}</label>
        <span>{{ item.balance }}</span>
      </div>
    </div>
  </div>
</template>

<script>

import "./index.scss"

export default {
  name: 'WalletList',
  props: {
    data: {
        type: Array,
        default: () => []
    }
  },

}

</script>
