<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-26 15:30:37
 * @Description:
-->
<template>
  <div class="wallet-list">
    <div
      v-for="item in data"
      :key="item.id"
      class="wallet-list-item"
    >
      <div class="p1">
        <label>核销金额</label>
        <span>{{ item.amount ||'0.00' }}</span>
      </div>
      <div class="p1">
        <label>核销状态</label>
        <!-- <span>  {{ item.reviewStatus }}</span> -->
        <span><bm-form-text :value="item.reviewStatus" dictCode="reviewStatus"></bm-form-text></span>
      </div>
      <div class="p1">
        <label>提交时间</label>
        <span>{{ item.submitTime }}</span>
      </div>
      <div class="p1" v-if="item.auditTime">
        <label>通过时间</label>
        <span>{{ item.auditTime }}</span>
      </div>
      <div class="p1" v-if="item.rejectTime">
        <label>驳回时间</label>
        <span>{{ item.rejectTime }}</span>
      </div>
      <div class="p1">
        <label>核销编码</label>
        <span>{{ item.sourceCode }}</span>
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
