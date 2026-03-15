<template>
  <view class="resources-list">
    <view class="content">
      <div class="list-card"
           v-for="(item, index) in dataSourse"
           :key="index"
           @tap="goPage(item)">
        <div class="resources-list_title">{{item.signTaskName}}</div>
        <div class="resources-list_item">
          <span class="resources-list_label">签收时间段:</span><span class="color222">{{item.signTaskStartTime.slice(0, 11)}} ~ {{item.signTaskEndTime.slice(0, 11)}}</span>
        </div>
        <div class="resources-list_item" ><span class="resources-list_label">签收资源信息</span></div>
        <div class="resources-list_item"
        v-for="k in item.signTaskActivityDetails"><span class="resources-list_label">{{k.signResourceName}}</span><span class="color222">{{k.quantity}}{{k.saleUnit}}</span></div>
        <div class="resources-list_item"  v-if="item.signTaskStatus === 1">
          <span class="resources-list_label">签收时间:</span><span  class="color222">{{item.signDate.slice(0, 11)}}</span>
        </div>
        <div v-if="item.signTaskStatus === 0 || item.signTaskStatus === 3" style="display:flex;justify-content: flex-end">
          <div class="button-sxg">去签收</div>
        </div>
      </div>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import CustomTable from "../table/index.vue";
export default {
  name: 'resourcesList',
  props: {
    dataSourse: {
      type: Array,
      default: []
    }
  },
  components: {
    "custom-table": CustomTable
  },
  watch: {},
  data() {
    return {
      status: this.approveStatus,
      data: []
    };
  },
  methods: {
    goPage(item) {
      Taro.navigateTo({
        url: '/views/resources/confirm/index?id='+item.id,
      });
    }
  }
}
</script>
