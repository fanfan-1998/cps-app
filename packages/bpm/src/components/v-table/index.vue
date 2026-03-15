<!--
 * @Author: 程新智
 * @Date: 2021-09-15 15:09:55
 * @LastEditTime: 2023-06-16 10:28:57
 * @LastEditors: yangzhang
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\components\table.vue
-->
<template>
  <div class="table-com">
    <table cellpadding="0" cellspacing="0" width="100%">
      <thead>
        <th
          v-for="(vo, inx) in option.column"
          :key="inx"
          :width="vo.width"
          :align="vo.headerAlign || option.headerAlign"
        >
          <div class="label">{{ vo.label }}</div>
        </th>
      </thead>
      <tbody>
        <tr v-for="(vo, inx) in data" :key="inx">
          <td
            v-for="(v, i) in option.column"
            :key="i"
            :align="v.columnAlign || option.columnAlign"
          >
            <div class="td-font">
              {{ vo[v.prop] }}
            </div>
            <div v-if="v.slot">
              <slot :name="v.prop" :row="vo"></slot>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import index from "./index";
export default index;
</script>
