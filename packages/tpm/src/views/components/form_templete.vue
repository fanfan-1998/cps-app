<!--
 * @Author: FengJie
 * @Date: 2022-11-23 20:02:16
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-30 16:45:35
 * @Description: 
-->
<template>
  <div class="formTemplete">
    <div
      v-if="item.controllKey.widgetCode === 'simpleInputWidget'"
      class="form-cell form-userName"
    >
      <at-input
        v-model="item.value"
        name="userName"
        :title="item.fieldName"
        type="text"
        :required="item.required"
        :placeholder="'请输入'+item.fieldName"
        :value="item.value"
        :on-change="inputChange"
      />
    </div>
    <div
      v-if="item.controllKey.widgetCode === 'simpleRadioWidget'"
      class="form-cell radio-box"
    >
      <view class="radio-title">
        {{ item.fieldName }}
      </view>
      <at-checkbox
        class="radio-content"
        :options="options"
        :selected-list="checkedList"
        :on-change="radioChange"
      />
    </div>
    <div
      v-if="item.controllKey.widgetCode === 'simpleTextWidget'"
      class="form-cell"
    >
      <div>
        {{ item.fieldName }}
      </div>
      <at-textarea
        :value="formValue.leaveReason"
        :count="false"
        placeholder="请输入请假理由"
        :on-change="(val) => onChange('leaveReason', val)"
      />
    </div>
  </div>
</template>

<script>
import "../implement/index.scss"
import { AtCheckbox } from 'taro-ui-vue'

export default {
    components: {
        AtCheckbox,
    },
    props:{
        item:{
          type:Object,
          default:()=>({})
        }
    },
    data(){
      return {
        formValue:{},
        options: [
            {
            label: "是",
            value: "true",
            },
            {
            label: "否",
            value: "false",
            },
        ],
        checkedList:[],
      }
    },
    methods:{
      /**
       * 单选框change事件
      */
      radioChange(){},
      /**
       * 输入框change事件
      */
      inputChange(val){
        this.item.value = val
        this.$emit('change')
      }
    }
}
</script>