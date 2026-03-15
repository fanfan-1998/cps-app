<!--
 * @Author: NeveSto
 * @Date: 2022-11-07 17:47:38
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-08 15:33:07
 * @Description: 
-->
<template>
  <div>
    <picker mode="date" :value="value" @change="handleDateChange">
      <view class="demo-list-item">
        <view class="demo-list-item__label">
          <span v-if="required" class="required">*</span>{{ title }}
        </view>
        <view class="demo-list-item__value">
          {{ value || "请选择日期" }}
          >
        </view>
      </view>
    </picker>
  </div>
</template>

<script>
export default {
  props: {
    isView: Boolean,
    value: String,
    title: String,
    field: String,
    required: Boolean,
  },
  data() {
    return {};
  },
  methods: {
    handleDateChange(event) {
      this.$emit("change", {
        field: this.field,
        value: event.detail.value,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.demo-list-item__label {
  padding: 20px 10px;
  border-top: 1px solid #f8f8f8;
  border-bottom: 1px solid #f8f8f8;
}
</style>
