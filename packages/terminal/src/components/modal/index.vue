<template>
  <div class="scan-code-modal" v-if="show" @click="$emit('update:show', false)">
    <div class="scan-code-modal_body" @click.stop="">
      <div class="scan-code-modal_title">筛选</div>
      <div class="scan-code_form">
        <div class="scan-code_form_title">商品编码</div>
        <input type="text" v-model="params.goodsCode" placeholder="请输入商品编码"/>
        <div class="scan-code_form_title">商品名称</div>
        <input type="text" v-model="params.goodsName" placeholder="请输入商品名称"/>
        <div class="scan-code_form_title">批次号</div>
        <input type="text" v-model="params.batchNumber" placeholder="请输入批次号"/>
      </div>
      <div class="button-box">
        <div class="button-sxg default" @click="reset">重置</div>
        <div class="button-sxg" @click="confirm">确认</div>
      </div>
    </div>
  </div>
</template>

<script>
import './index.scss'

export default {
  name: "index",
  props: ['show'],
  data() {
    return {
      dictObj: {},
      params: {
        goodsCode:'',
        goodsName:'',
        batchNumber:'',
      }
    }
  },
  created() {
  },
  methods: {

    async reset() {
      this.params = this.$options.data().params
      this.$emit('confirm', this.params)
    },

    async confirm() {
      this.$emit('confirm', this.params)
    }
  }
}
</script>

<style scoped>

</style>
