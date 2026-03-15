<!--
 * @Author: chenlei
 * @Date: 2022-01-15 14:27:50
 * @LastEditors: chenlei
 * @LastEditTime: 2022-01-15 16:52:16
 * @Description:
-->
<template>
  <view class="custom_table">
    <!-- 标题 -->
    <view class="custom_table_head row-bg">
      <view
        v-for="(item2, index) in tableData.columns"
        :key="index"
        class="cell"
        :style="`display:${item2.showCell ? 'block': 'none'}`"
      >
        {{ item2.title }}
      </view>
    </view>
    <!-- 内容 -->
    <view
      v-for="(row, rowIndexs) in tableData.dataSource"
      :key="rowIndexs"
      :class="`${
        (rowIndexs + 1) % 2 == 0
          ? 'custom_table_body row-bg'
          : 'custom_table_body'
      }`"
    >
      <view
        v-for="(item2, index) in tableData.columns"
        :key="index"
        class="cell"
      >
        <img
          v-if="item2.dataIndex === 'urlPath'"
          :src="row[item2.dataIndex]"
        >
        <view v-else>
          {{ row[item2.dataIndex] }}
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import table from "./index";
export default table;
</script>
