<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-11 17:43:16
 * @Description:
-->
<template>
  <div class="detail-list">
    <div
      v-for="item in data"
      :key="item.id"
      class="detail-list-item"
    >
      <div class="p1">
        <label>
          <div v-if="item.rebateType">{{ item.rebateType }}</div>
          <div>{{ item.agreementName || item.triggerAction || '-' }}</div>
        </label>
        <span :class="item.type === '1'?'':'reduce'">{{ item.type === '1'?'+':'-' }}{{ item.amount }}</span>
      </div>
      <div class="p2" v-if="item.policyName">
        <at-tag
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
        <label>{{ item.createTime }}</label>
        <span>{{ item.balance || '-' }}</span>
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
  }
}

</script>
