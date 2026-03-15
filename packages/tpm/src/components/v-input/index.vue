<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-17 10:13:02
 * @Description: 
-->
<template>
  <AtInput
    class="form-input"
    name="value1"
    :required="required"
    :title="title"
    :type="type"
    :placeholder="'请输入' + title"
    :value="value1"
    :disabled="props.disabled || isView"
    :on-change="handleChange"
  />
</template>

<script>
import { AtInput } from "taro-ui-vue";
export default {
  components: {
    AtInput,
  },
  props: {
    title: String,
    type: String,
    value: [String, Number],
    field: String,
    isView: Boolean,
    disabled: {
      type: Boolean,
      value: false,
    },
    required: {
      type: Boolean,
      value: false,
    },
    props: Object,
  },
  data() {
    return {
      value1: null,
    };
  },
  watch: {
    value: {
      handler(n, o) {
        this.value1 = n;
      },
      immediate: true,
    },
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

<style lang="scss">
/* components/custom/upload-image/index.wxss */
.form-input {
  .at-input--disabled {
    opacity: 1;
    input {
      color: #999;
    }
  }
}
</style>
