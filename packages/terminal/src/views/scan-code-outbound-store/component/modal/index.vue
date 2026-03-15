<template>
  <div class="scan-code-modal" v-if="show">
      <div class="scan-code-modal_body">
        <div class="scan-code-modal_title">筛选</div>
        <div class="scan-code_form">
          <div class="scan-code_form_title">订单编码</div>
          <input type="text" v-model="params.templateName" placeholder="请输入分利协议名称"/>
          <div class="scan-code_form_title">供货商</div>
          <input type="text" v-model="params.templateName" placeholder="请输入分利协议名称"/>
          <div class="scan-code_form_title">下单人</div>
          <input type="text" v-model="params.templateName" placeholder="请输入分利协议名称"/>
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
import request from "../../../../utils/request";
export default {
  name: "index",
  props: ['show'],
  data() {
    return {
      dictObj: {},
      params: {
        codeTypeId: '',
        enterType: '',
        templateName: '',
      }
    }
  },
  created() {
    // this.getDictCode()
  },
  methods: {
    /**
     * 获取数据字典
     */
    async getDictCode() {
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList?dictTypeCodeList=code-type-sxg&dictTypeCodeList=EnterType")
      console.log(res);
      this.dictObj = {...res}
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
