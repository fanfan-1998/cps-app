<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-07-24 11:32:10
 * @Description: 完善信息
-->
<template>
  <div class="bm-perfect">

    <div class="bm-form">
      <bm-title
        v-for="(ruleItem, ruleIndex) in rules"
        :key="ruleIndex"
        class="bm-form-header"
        :title="ruleItem.title"
      >
        <div class="bm-list">
          <div v-for="(item, index) in ruleItem.rule" :key="index">
            <bm-list-item
              v-if="item.type !== 'imagePicker'"
              :required="getRequired({ item, ruleIndex })"
              :line-type="ruleItem.rule.length !== index + 1 ? 'solid' : ''"
            >
              <Input
                v-if="item.type === 'input' && item.props.type !== 'code'"
                class="control"
                ref="input"
                :maxlength="item.props.maxlength ? item.props.maxlength : 50"
                :disabled="
                  typeof item.props.disabled === 'undefiend'
                    ? false
                    : item.props.disabled
                "
                :type="item.props.type === 'phone' ? 'number' : item.props.type"
                :cursor="inputCursor[index]"
                :placeholder="item.props.placeholder"
                :value="item.value"
                @input="(event) => handleChange({ item, ruleIndex, event, index })"
              />


              <div v-if="item.type === 'select'" style="display: flex;
    width: 100%;">
                <input   class="control"
                         :disabled="true"
                         :placeholder="item.props.placeholder"
                         :value="item.label || ''"
                         @click=" beforeOpenModal(item, index)"
                />
                <div class="picker-item-icon">
                  <bm-icon type="bm-down-line" />
                </div>
              </div>


              <!-- rangeKey="label" -->
              <picker
                v-if="item.type === 'picker'"
                class="picker"
                :mode="item.props.mode"
                :range="item.props.dataSource"
                :value="item.value"
                @change="(event) => handleChange({ item, ruleIndex, event })"
              >
                <view class="picker-item">
                  <view
                    v-show="!item.value"
                    class="picker-item-placeholder"
                  >
                    {{ item.props.placeholder }}
                  </view>
                  <view
                    v-show="item.value"
                    class="picker-item-value"
                  >
                    {{ item.value }}
                  </view>
                  <view class="picker-item-icon">
                    <bm-icon type="bm-down-line" />
                  </view>
                </view>
              </picker>
              <view
                class="picker"
                v-if="item.type === 'location'"
                @tap="() => goPage(item)"
              >
                <view class="picker-item">
                  <view
                    class="picker-item-placeholder"
                    v-show="!item.value"
                    >{{ item.props.placeholder }}</view
                  >
                  <view
                    class="picker-item-value"
                    v-show="item.value"
                  >
                    {{ item.value }}
                  </view>
                  <image
                    class="picker-item-icon"
                    src="../../../../assets/images/register/location@2x.png"
                  />
                </view>
              </view>
              <view
                class="picker"
                v-if="item.type === 'getPhone'"
              >
                <view class="picker-item">
                  <input type="text" :placeholder="item.validate[0].message"   @change="(event) => handleChange({ item, ruleIndex, event })">
<!--                  open-type="getPhoneNumber"-->
<!--                  bindgetphonenumber="getPhoneNumber"-->
                  <button
                    type="primary"
                    :disabled="!!second"
                    class="picker-item-button"
                    @click="(e) => getAuthCode(e, item)"
                    >{{ second ? second : item.props.placeholder }}</button
                  >
<!--                  <view-->
<!--                    class="picker-item-value"-->
<!--                    v-show="item.value"-->
<!--                  >-->
<!--                    {{ item.value }}-->
<!--                  </view>-->

                </view>
              </view>
            </bm-list-item>
            <bm-image-picker
              v-if="item.type === 'imagePicker'"
              :title="item.props.placeholder"
              :required="getRequired({ item, ruleIndex })"
              :files="item.value || []"
              :show-num="1"
              :on-change="(event) => handleChange({ item, ruleIndex, event })"
              :upload-icon="uploadIcon"
              :uploadUrl="uploadUrl"
            />
          </div>
        </div>
      </bm-title>
    </div>

    <CustomModal v-if="customModalShow"
                 :show="customModalShow"
                 :onClose="closeModal"
                 :options="modalOption.props && modalOption.props.option"
                 :onConfirm="confirmSubmit"
                 :listData="modalData"></CustomModal>
  </div>
</template>

<script>
import Perfect from "./index";
export default Perfect;
</script>
