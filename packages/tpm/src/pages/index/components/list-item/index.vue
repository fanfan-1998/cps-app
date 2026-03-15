<!--
 * @Author: NeveSto
 * @Date: 2022-09-23 14:05:59
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-23 15:42:02
 * @Description: 
-->
<template>
  <div class="item-content">
    <!-- <div v-if="current == 3" class="item header">
      <div>
        {{ data.content }}
      </div>
      <div>
        <AtTag
          circle
          class="process_ing"
          :style="{
            borderColor: getStatusName(data.processStatus).color,
            backgroundColor: getStatusName(data.processStatus).color,
          }"
          size="small"
          >{{ getStatusName(data.processStatus).title }}</AtTag
        >
      </div>
    </div> -->
    <div class="item header">
      <div>
        {{ data.actionName }}
      </div>
      <div style="color:#2e7afb">
        TPM活动
      </div>
    </div>
    <div class="item">
      <div>活动时间</div>
      <div>
        {{ data.actionStartTime +' 至 '+data.actionEndTime }}
      </div>
    </div>
    <div class="item">
      <div>活动总金额</div>
      <div>
        {{ data.totalAmount }}
      </div>
    </div>
    <div class="item">
      <div>总使用金额</div>
      <div>
        {{ data.usedAmount }}
      </div>
    </div>
    <div class="item">
      <div>本店已使用金额</div>
      <div>
        {{ data.storeUsedAmount }}
      </div>
    </div>
  </div>
</template>

<script>
import { AtTag } from "taro-ui-vue";
import "./index.scss";
export default {
  components: {
    AtTag,
  },
  props: {
    data: Object,
    tagList: Array,
    current: Number,
  },
  methods: {
    // 根据状态不同获取状态颜色及名字
    getStatusName(processStatus) {
      const color = {
        0: "#07c160",
        2: "#2e7afb",
        3: "#67c23a",
        4: "#f56c6c",
        5: "#909399",
      };
      return {
        title: this.tagList.find((e) => e.value == processStatus).title,
        color: color[processStatus],
      };
    },
  },
};
</script>
