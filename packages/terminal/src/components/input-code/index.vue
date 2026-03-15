<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-09 11:27:23
 * @Description: 密码输入框组件
-->
<template>
  <view class="input-code">
    <view class="bm-form">
      <view class="form-item">
        <view class="form-item-label">手机号码</view>
        <view class="form-item-control">
          <view class="phone-box">
            <view class="phone-prefix">+86</view>
            <view class="form-item-control-input">
              <input
                type="number"
                :maxlength="11"
                placeholder="请输入手机号"
                :value="phone"
                :disabled="prames.disabled"
                @input="e => handleChange('phone', e)"
              />
            </view>
          </view>
        </view>
      </view>
      <view class="form-item">
        <view class="form-item-label">验证码</view>
        <view class="form-item-control">
          <view class="form-item-control-input">
            <view class="form-item-control-flex">
              <input
                class="input-code"
                type="number"
                :maxlength="6"
                placeholder="请输入验证码"
                :value="code"
                @input="e => handleChange('code', e)"
              />
              <view class="code-text">
                <text
                  :class="codeDisabled ? '' : 'action'"
                  v-if="!hasCode"
                  @tap="getCode"
                  >获取验证码</text
                >
                <text v-else-if="second">{{ second }}s</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import InputCode from "./index";
export default InputCode;
</script>
