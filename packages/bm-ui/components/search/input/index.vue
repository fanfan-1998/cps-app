<!--
 * @Author: chenlei
 * @Date: 2021-08-25 11:18:25
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-26 11:34:39
 * @Description:
-->
<template>
  <view class="bm-filter-search">
    <view class="bm-input-search">
      <bm-icon type="bm-search" />
      <at-input type="text" :placeholder="placeholder" :on-change="handleChange" />
      <at-button circle type="primary" :on-click="handleSearch">
        搜索
      </at-button>
    </view>
  </view>
</template>

<script>
import "./index.scss";
export default {
  props: {
    field: {
      type: String,
      default: () => ''
    },
    placeholder: {
      type: String,
      default: () => '请输入'
    },
    onChange: {
      type: Function,
      default: function () {
        return function () { }
      },
    }
  },
  data() {
    return {
      value: ''
    }
  },
  methods: {
    handleChange(value) {
      this.value = value;
    },
    handleSearch() {
      if (this.field && this.onChange) {
        this.onChange({
          [this.field]: this.value
        });
      }
    }
  }
}
</script>
