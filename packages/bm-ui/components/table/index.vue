<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-10 11:23:27
 * @Description: 表格
-->
<template>
  <view class="bm-table-wrapper">
    <view class="bm-spin-nested-loading">
      <view class="bm-spin-container">
        <view class="bm-table">
          <view class="bm-table-content">
            <view class="table">
              <view class="table-thead">
                <!-- <view
                  class="table-cell sort-index"
                  v-if="newcolumns.length && sortIndex"
                  >序号</view
                > -->
                <view
                  class="table-cell sort-index"
                  v-if="sortIndex"
                  >序号</view
                >
                <view
                  class="table-cell"
                  :style="getCellStyles(items, index)"
                  v-for="(items, index) in newcolumns"
                  :key="index"
                  >{{ items.title }}</view
                >
              </view>
              <view class="table-tbody">
                <view
                  :class="
                    `table-row ${(rowIndex + 1) % 2 == 0 ? 'row-bg' : ''}`
                  "
                  v-for="(row, rowIndex) in newDataSource"
                  :key="rowIndex"
                >
                  <view class="table-cell sort-index" v-if="sortIndex">{{
                    rowIndex + 1
                  }}</view>
                  <view
                    :class="
                      `table-cell ${(rowIndex + 1) % 2 == 0 ? 'row-bg' : ''}`
                    "
                    :style="getCellStyles(items, index)"
                    v-for="(items, index) in newcolumns"
                    :key="index"
                    >
                    <slot v-if="items.render" :text="row[items.dataIndex]" :record="row" :index="rowIndex" />
                    <view v-else>{{ row[items.dataIndex]}}</view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import BmTable from "./index";
export default BmTable;
</script>
