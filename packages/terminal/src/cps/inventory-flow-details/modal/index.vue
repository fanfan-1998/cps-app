<template>
  <div class="scan-code-modal" v-if="show" @click="$emit('update:show', false)">
    <div class="scan-code-modal_body">
      <div class="scan-code-modal_title">筛选</div>
      <div class="scan-code_form">
        <div class="scan-code_form_title">出库时间</div>
        <div class="scan-code_form_date">
          <div class="date-box">
            <picker mode="date" @change="e => onDateChange(e, 'outStartDate')">
              <div>
                <span>{{ params.outStartDate || '请选择' }}</span>
                <i v-if="!params.outStartDate" class="iconfont bm-down"></i>
              </div>
            </picker>
            <i v-if="params.outStartDate" @click="onCloseDate('outStartDate')" class="iconfont bm-close-circle"></i>
          </div>
          <span>至</span>
          <div class="date-box">
            <picker mode="date" @change="e => onDateChange(e, 'outEndDate')">
              <div>
                <span>{{ params.outEndDate || '请选择' }}</span>
                <i v-if="!params.outEndDate" class="iconfont bm-down"></i>
              </div>
            </picker>
            <i v-if="params.outEndDate" @click="onCloseDate('outEndDate')" class="iconfont bm-close-circle"></i>
          </div>
        </div>
        <div class="scan-code_form_title">商品名称</div>
        <input
          v-model="params.productName"
          type="text"
          placeholder="请输入商品名称"
        />
        <div class="scan-code_form_title">商品编码</div>
        <input
          v-model="params.productCode"
          type="text"
          placeholder="请输入商品编码"
        />
        <div class="scan-code_form_title">商品价格</div>
        <input
          v-model="params.price"
          type="text"
          placeholder="请输入商品价格"
        />
        <div class="scan-code_form_title">单据编码</div>
        <input
          v-model="params.relatedOrderCode"
          type="text"
          placeholder="请输入单据编码"
        />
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
        outStartDate: "",
        outEndDate: "",
        outTerminalName: "",
        inTerminalName: "",
        inEndDate: "",
        inStartDate: ""
      }
    }
  },
  created() {
  },
  methods: {


    /**
     * 时间 - 清除
     * @param name
     */
    onCloseDate(name) {
      this.params[name] = ''
    },

    /**
     * 时间 - 选择
     * @param e
     * @param name
     */
    onDateChange(e, name) {
      console.log(e, name)
      this.params[name] = e.detail.value
    },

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
