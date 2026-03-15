<!--
 * @Author: chenlei
 * @Date: 2021-08-25 11:18:25
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-26 09:52:59
 * @Description:
-->
<template>
  <div class="bm-filter-tag">
    <bm-radio-button-group
      :value="value"
      type="secondary"
      full
      underline
      :options="options"
      :on-change="(data) => onChange(data)"
    />
  </div>
</template>

<script>
  import "./index.scss";
  export default {
    props: {
      value: {
        type: String,
        default: () => ''
      },
      options: {
        type: Array,
        default: () => []
      },
      onChange: {
        type: Function,
        default: function () {
          return function () {}
        },
      }
    },
    data() {
      return {

      }
    },
    created() {

    },
    methods: {
    }
  }
</script>
