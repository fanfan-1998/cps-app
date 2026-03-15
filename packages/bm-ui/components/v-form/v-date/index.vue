<!--
 * @Author: your name
 * @Date: 2021-09-18 09:34:04
 * @LastEditTime: 2021-09-22 17:45:32
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\components\v-date\index.vue
-->
<template>
  <picker
    class="rui-picker rui-class"
    mode="multiSelector"
    :range="times"
    :value="timesIndex"
    :disabled="curDisabled"
    @change="changeDate"
    @cancel="cancelDate"
    @columnchange="columnchangeDate"
  >
    <slot></slot>
  </picker>
</template>

<script>
import index from "./index.ts";
export default index;
</script>
