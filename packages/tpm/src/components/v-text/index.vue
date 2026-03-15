<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-10 10:42:20
 * @Description: 
-->
<template>
  <div class="cell">
    <div class="cell-title">
      {{ title }}
    </div>
    <div class="cell-value" :style="{ color: props.color }" @click="props.on.scan">
      {{ value }}
    </div>
  </div>
</template>

<script>
export default {
  componends: {},
  props: {
    title: String,
    value: [String, Number],
    props: {
      type: Object,
      default: () => {
        return {
          on: Object,
          color: "#333",
        };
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
.cell {
  display: flex;
  height: 40px;
  align-items: center;
  color: black;
  background-color: white;
  font-size: 32px;
  padding: 20px 10px;
  &-title {
    flex: 1;
    text-align: left;
  }
  &-value {
    flex: 1;
    text-align: right;
  }
}
</style>
