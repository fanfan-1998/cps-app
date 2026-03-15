<!--
 * @Author: NeveSto
 * @Date: 2022-11-07 16:59:42
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-09 14:36:11
 * @Description: 
-->
<template>
  <view class="form-switch">
    <span v-if="required" class="required">*</span>
    <AtSwitch
      :disabled="isView"
      :title="title"
      :checked="switchValue"
      :on-change="handleChange"
    />
  </view>
</template>

<script>
import { AtSwitch } from "taro-ui-vue";
export default {
  components: {
    AtSwitch,
  },
  props: {
    title: String,
    field: String,
    required: Boolean,
    value: [String, Boolean],
    isView: Boolean,
    props: {
      type: Object,
      default: () => {
        return {
          activity: true,
          inactive: false,
        };
      },
    },
  },
  data() {
    return {
      switchValue: false,
    };
  },
  watch: {
    value: {
      handler(n, o) {
        this.switchValue = this.props.activity = n;
      },
    },
  },
  methods: {
    handleChange(value) {
      this.$emit("change", {
        field: this.field,
        value: value ? this.props.activity || "1" : this.props.inactive || "0",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.form-switch {
  display: flex;
  background-color: white;
  .required {
    display: flex;
    width: 10px;
    font-size: 36px;
    justify-content: center;
    align-items: center;
    flex: none;
    padding: 10px;
    padding-right: 0px;
    // margin-right: 10px;
    color: red;
  }
  .at-switch {
    flex: 1;
  }
}
</style>
