<!--
 * @Author: 程新智
 * @Date: 2021-09-15 18:15:40
 * @LastEditTime: 2021-09-17 09:54:43
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\initiateApproval\components\form.vue
-->
<template>
  <div class="v-form">
    <div class="items">
      <div class="item" v-for="(vo, inx) in option.column" :key="inx">
        <div class="item-label" :style="vo.width">{{ vo.label }}</div>
        <!-- 文本框 -->
        <input
          :disabled="option.type === 'details' ? true : vo.disabled"
          v-if="vo.type ? false : true"
          class="item-value"
          v-model="form[vo.prop]"
          :placeholder="
            option.type === 'details'
              ? ''
              : vo.placeholder || `请输入${vo.label}`
          "
        />
        <!-- 选择框 -->
        <div v-if="vo.type === 'select'" class="item-value">
          <picker
            mode="selector"
            :range="vo.dic"
            @change="onChange($event, vo.dic, vo.prop)"
          >
            <view class="picker">
              <input
                disabled
                :placeholder="
                  option.type === 'details'
                    ? ''
                    : vo.placeholder || `请选择${vo.label}`
                "
                v-model="form[vo.prop]"
                type="text"
              />
            </view>
          </picker>
          <AtIcon value="chevron-down" size="40" color="#333"></AtIcon>
        </div>
        <!-- 时间选择器 -->
        <div v-if="vo.type === 'date'" class="item-value">
          <vDate
            :fields="vo.fields"
            start="2010-00-00 00:00:00"
            end="2030-12-30 23:59:59"
            :value="form[vo.prop]"
            @change="onTimeChange($event, vo.prop)"
          >
            <input
              disabled
              :placeholder="
                option.type === 'details'
                  ? ''
                  : vo.placeholder || `请选择${vo.label}`
              "
              v-model="form[vo.prop]"
              type="text"
            />
          </vDate>
          <AtIcon value="chevron-down" size="40" color="#333"></AtIcon>
        </div>
        <!-- 文本域 -->
        <textarea
          :disabled="option.type === 'details' ? true : vo.disabled"
          v-if="vo.type === 'textarea'"
          class="item-value value-details"
          v-model="form[vo.prop]"
          type="textarea"
          :placeholder="
            option.type === 'details'
              ? ''
              : vo.placeholder || `请输入${vo.label}`
          "
        />
      </div>
    </div>
  </div>
</template>

<script>
import index from "./index";
export default index;
</script>
