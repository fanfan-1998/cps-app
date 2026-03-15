<!--
 * @Author: your name
 * @Date: 2021-09-18 09:34:04
 * @LastEditTime: 2022-11-07 17:44:51
 * @LastEditors: NeveSto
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
    <slot> 时间 </slot>
  </picker>
</template>

<script>
import index from "./index.ts";
export default index;
</script>
