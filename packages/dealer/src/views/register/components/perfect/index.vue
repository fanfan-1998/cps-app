<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-14 14:29:00
 * @Description: 完善信息
-->
<template>
  <view class="bm-perfect">
    <bm-title class="perfect" title="请完善您的信息">
      <view class="bm-store-location">
        <view class="left">
          <!-- <bm-icon type="bm-a-mendianicon1x" /> -->
          <image
            class="bm-icon"
            src="../../../../assets/images/register/store@2x.png"
          />
        </view>
        <view class="right">
          <view class="title">{{prames.terminalName}}</view>
          <view class="note">{{prames.terminalAddress}}</view>
        </view>
      </view>
      <view class="bm-form">
        <bm-title
          class="bm-form-header"
          :title="ruleItem.title"
          v-for="(ruleItem, ruleIndex) in rules"
          :key="ruleIndex"
        >
          <view class="bm-list">
            <view v-for="(item, index) in ruleItem.rule" :key="index">
              <bm-list-item
                :icon="item.icon"
                :required="getRequired({ item, ruleIndex })"
                v-if="item.type !== 'imagePicker'"
                :lineType="ruleItem.rule.length !== index +1 ? 'solid': '' "
              >
                <input
                  v-if="item.type === 'input' && item.props.type !== 'code'"
                  class="control"
                  :maxlength="item.props.maxlength ? item.props.maxlength : 50"
                  :type="
                    item.props.type === 'phone' ? 'number' : item.props.type
                  "
                  :disabled="typeof item.props.disabled === 'undefiend' ? false : item.props.disabled"
                  :placeholder="item.props.placeholder"
                  :value="app.registers[item.field]"
                  @input="event => handleChange({ item, ruleIndex, event })"
                />
                <!-- rangeKey="label" -->
                <picker
                  class="picker"
                  v-if="item.type === 'picker'"
                  :mode="item.props.mode"
                  :range="item.props.dataSource"
                  
                  :value="app.registers[item.field]"
                  @change="event => handleChange({ item, ruleIndex, event })"
                >
                  <view class="picker-item">
                    <view
                      class="picker-item-placeholder"
                      v-show="!app.registers[item.field]"
                      >{{ item.props.placeholder }}</view
                    >
                    <view class="picker-item-value" v-show="app.registers[item.field]">
                      {{ app.registers[item.field] }}
                    </view>
                    <view class="picker-item-icon">
                      <bm-icon type="bm-down-line" />
                    </view>
                  </view>
                </picker>

                <view
                  class="form-item-control-flex"
                  v-if="item.type === 'input' && item.props.type === 'code'"
                >
                  <input
                    class="input-code"
                    :maxlength="6"
                    type="number"
                    :placeholder="item.props.placeholder"
                    :value="app.registers[item.field]"
                    @input="event => handleChange({ item, ruleIndex, event })"
                  />
                  <view class="code-text">
                    <view v-if="!hasCode" @tap="getCode">获取验证码</view>
                    <text v-else-if="second">{{ second }}s</text>
                  </view>
                </view>
              </bm-list-item>
              <bm-image-picker
                v-if="item.type === 'imagePicker'"
                :title="item.props.placeholder"
                :required="getRequired({ item, ruleIndex })"
                :files="app.registers[item.field]"
                :showNum='1'
                :onChange="event => handleChange({ item, ruleIndex, event })"
                :uploadIcon="uploadIcon"
              />
            </view>
          </view>
        </bm-title>
      </view>
    </bm-title>
  </view>
</template>

<script>
import Perfect from "./index";
export default Perfect;
</script>
