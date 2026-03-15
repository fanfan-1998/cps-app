<!--
 * @Author: NeveSto
 * @Date: 2022-09-23 14:05:59
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-13 17:28:21
 * @Description: 
-->
<template>
  <div class="list-item-content">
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
        {{ data.processTitle }}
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
    </div>
    <div class="item">
      <div>申请人</div>
      <div>
        {{ data.createName }}
      </div>
    </div>
    <div class="item">
      <div>申请时间</div>
      <div>
        {{ data.createTime }}
      </div>
    </div>
  </div>
</template>

<script>
import { AtTag } from "taro-ui-vue";
import "./index.scss";
export default {
  props: {
    data: Object,
    tagList: Array,
    current: Number,
  },
  components: {
    AtTag,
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
