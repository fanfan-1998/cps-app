<template>
  <div class="scan-code-modal" v-if="show">
    <div class="scan-code-modal_body">
      <div class="scan-code-modal_title">筛选</div>
      <div class="scan-code_form">
        <div class="scan-code_form_title">调出终端名称</div>
        <input type="text" v-model="params.outTerminalName" placeholder="请输入调出终端名称"/>
        <div class="scan-code_form_title">调入终端名称</div>
        <input type="text" v-model="params.inTerminalName" placeholder="请输入调入终端名称"/>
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
        <div class="scan-code_form_title">完成入库时间</div>
        <div class="scan-code_form_date">
          <div class="date-box">
            <picker mode="date" @change="e => onDateChange(e, 'inStartDate')">
              <div>
                <span>{{ params.inStartDate || '请选择' }}</span>
                <i v-if="!params.inStartDate" class="iconfont bm-down"></i>
              </div>
            </picker>
            <i v-if="params.inStartDate" @click="onCloseDate('inStartDate')" class="iconfont bm-close-circle"></i>
          </div>
          <span>至</span>
          <div class="date-box">
            <picker mode="date" @change="e => onDateChange(e, 'inEndDate')">
              <div>
                <span>{{ params.inEndDate || '请选择' }}</span>
                <i v-if="!params.inEndDate" class="iconfont bm-down"></i>
              </div>
            </picker>
            <i v-if="params.inEndDate" @click="onCloseDate('inEndDate')" class="iconfont bm-close-circle"></i>
          </div>

        </div>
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
    this.getDictCode()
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
