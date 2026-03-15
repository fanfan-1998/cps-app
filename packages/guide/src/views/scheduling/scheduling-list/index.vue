<template>
  <bm-layout
    title="排班列表"
    :header="true"
    :page-height="true"
    class-name="scheduling-list"
  >
  <div class="schedule-list-box">
    <at-tabs
      :current="current"
      :tab-list="tabList"
      :on-click="handleClick"
    >
      <at-tabs-pane :current="current" :index="0">
          <view v-if="current === 0">
            全部内容
            <list-item></list-item>
          </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="1">
          <view v-if="current === 1">
            待审核内容
          </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="2">
          <view v-if="current === 2">
            审核通过内容
          </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="3">
          <view v-if="current === 3">
            审核驳回内容
          </view>
      </at-tabs-pane>
    </at-tabs>
  </div>
  </bm-layout>
</template>

<script>
import ItemList from "../compounds/list/index.vue"
import "./index.scss"
export default {
  name: "scheduling-list",
  data() {
    return {
      current: 0,
      tabList: [
        {
          title: "全部", value: "0"
        },
        {
          title: "待审核", value: "1"
        },
        {
          title: "审核通过", value: "2"
        },
        {
          title: "审核驳回", value: "3"
        }
      ],
      ruleList: [
        {
          text: "申请时段", lable: "title01"
        },
        {
          text: "排班时段", lable: "title02"
        },
        {
          text: "提交时间", lable: "title01"
        },
      ]
    }
  },
  components: {
    "list-item": ItemList
  },
  methods: {
    handleClick(val) {
      this.current = val;
    }
  }
}
</script>