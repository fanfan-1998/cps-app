<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: 李洋
 * @LastEditTime: 2021-08-11 15:37:22
 * @Description: 表单
-->
<template>
  <view class="bm-form">
    <view class="bm-form">
      <bm-title :title="ruleItem.title" v-for="(ruleItem, ruleIndex) in rules" :key="ruleIndex">
        <view class="bm-list">
          <view
            :class="`bm-list-item ${index === 1 && 'bottom-dashed'}`"
            v-for="(item, index) in ruleItem.rule"
            :key="index"
          >
            <view class="form-item bm-line-solid">
              <view class="form-item-control">
                <view class="form-item-control-box">
                  <view class="left">
                    <bm-icon
                      :type="item.icon"
                      v-if="item.icon && item.icon !== ''"
                    />
                  </view>
                  <view class="right">
                    <view :class="`box bm-line-solid`">
                      <input
                        class="control"
                        type="text"
                        :placeholder="item.props.placeholder"
                        :value="item.value"
                        @input="e => handleChange(item.field, e)"
                      />
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </bm-title>
    </view>
  </view>
</template>

<script>
import Form from "./index";
export default Form;
</script>
