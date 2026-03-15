<!--
 * @Author: NeveSto
 * @Date: 2022-11-10 10:18:59
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-10 14:33:38
 * @Description: 
-->
<template>
  <div>
    <FormText
      title="活动用酒扫码"
      :value="!isView ? '扫码' : ''"
      :props="{ color: '#1890ff', on: { scan: toScan } }"
    />
    <div class="table">
      <table cellpadding="0" cellspacing="0" border="0">
        <thead>
          <tr class="tr-head">
            <th>码序号</th>
            <th>物料名称</th>
            <th>物料编号</th>
            <th>扫码时间</th>
            <th>扫码地点</th>
          </tr>
        </thead>
        <tbody v-if="props.scanTable">
          <tr v-for="(item, idx) in props.scanTable.scanTable" :key="idx" class="td-cont">
            <th>{{ item.scanCode }}</th>
            <th>{{ item.materialName }}</th>
            <th>{{ item.materialCode }}</th>
            <th>{{ item.scanTime }}</th>
            <th>{{ item.scanLocation }}</th>
          </tr>
        </tbody>
      </table>
      <div v-if="props.scanTable && !props.scanTable.scanTable.length" class="noData">
        暂无记录
      </div>
    </div>
  </div>
</template>

<script>
import { FormText } from "@/components";
import Taro from "@tarojs/taro";
export default {
  components: {
    FormText,
  },
  props: {
    isView: Boolean,
    title: String,
    value: [String, Number, Array],
    field: String,
    props: {
      type: Object,
      default: () => {
        return {
          color: "#333",
        };
      },
    },
  },
  watch: {
    props: {
      handler(n) {
        if (n) {
          this.$emit("change", {
            field: this.field,
            value: n.scanTable.scanTable,
          });
        }
      },
      deep: true,
    },
  },
  created() {
    console.log(this.props, "props");
  },
  methods: {
    toScan(e) {
      if (this.isView) return false;
      Taro.navigateTo({
        url: "pages/scan/index",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.noData {
  text-align: center;
  font-size: 32px;
  width: 100%;
  padding: 20px 0;
}
tr {
  font-size: 32px;
}
th {
  min-width: 140px;
  padding: 20px;
  color: #333;
  // border: 1px solid #d8d8d8;
}
.tr-head {
  background-color: #d7d7d7;
}
.table {
  overflow-x: auto;
}
tbody th {
  background-color: white;
  border-left: 1px solid #f8f8f8;
  border-bottom: 1px solid #f8f8f8;
  word-break: keep-all;
  word-wrap: break-word;
}
</style>
