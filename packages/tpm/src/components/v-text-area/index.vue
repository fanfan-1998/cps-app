<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-08 16:44:29
 * @Description: 
-->
<template>
  <div class="v-area">
    <span class="v-area-title">
      <span v-if="required" class="required">*</span>
      {{ title }}
    </span>
    <AtTextarea
      name="value1"
      :placeholder="'请输入' + title"
      :value="value1"
      :disabled="disabled || isView"
      :on-change="handleChange"
    />
  </div>
</template>

<script>
import { AtTextarea } from "taro-ui-vue";
export default {
  components: {
    AtTextarea,
  },
  props: {
    title: String,
    value: [String, Number],
    field: String,
    isView: Boolean,
    required: Boolean,
    disabled: {
      type: Boolean,
      value: false,
    },
  },
  data() {
    return {
      value1: this.value,
    };
  },
  methods: {
    handleChange(value) {
      this.$emit("change", {
        field: this.field,
        value,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
/* components/custom/upload-image/index.wxss */
.v-area {
  border-top: 1px solid #f8f8f8;
  border-bottom: 1px solid #f8f8f8;
  padding: 20px 10px;
}
.v-area-title {
  display: block;
  background-color: white;
}
</style>
