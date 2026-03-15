<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-09 15:32:59
 * @Description: 
-->
<template>
  <div class="v-header">
    <div
      class="v-header-title"
      :style="{
        borderLeft: `5px solid ${props.borderColor || '#6190e8'}`,
        color: `${props.textColor || '#333'}`,
      }"
    >
      {{ title }}
    </div>
    <div class="v-header-value">
      <AtIcon value="chevron-down" style="font-size: 32px" color="#333" />
    </div>
  </div>
</template>

<script>
import { AtIcon } from "taro-ui-vue";
export default {
  components: {
    AtIcon,
  },
  props: {
    title: String,
    value: [String, Number],
    props: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {};
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
/* components/custom/upload-image/index.wxss */
.v-header {
  display: flex;
  padding: 20px 10px;
  background-color: white;
  align-items: center;
  font-size: 36px;
  color: black;
  &-title {
    flex: 1;
    text-align: left;
    padding: 0 0 0 10px;
  }
  &-value {
    flex: none;
    text-align: right;
  }
}
</style>
