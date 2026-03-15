<!--
 * @Author: 程新智
 * @Date: 2021-09-16 19:21:38
 * @LastEditTime: 2021-09-16 19:58:46
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\formInfo.vue
-->
<template>
  <div>
    <AtTabs
      :current="current"
      :swipeable="false"
      scroll
      :tabList="tablist"
      :onClick="handleClick"
    >
      <AtTabsPane
        :current="current"
        :index="inx"
        v-for="(vo, inx) in items"
        :key="inx"
      >
        <vList :list="list" />
      </AtTabsPane>
    </AtTabs>
  </div>
</template>

<script>
import vList from "../../../components/v-list/index.vue";
import "./formInfo.scss";
import { AtTabs, AtTabsPane } from "taro-ui-vue";
export default {
  components: {
    vList,
    AtTabs,
    AtTabsPane,
  },
  data() {
    return {
      items: [{}, {},{}],
      current: 0,
      tablist: [
        {
          title: "请假单1",
        },
        {
          title: "请假单2",
        },
        {
          title: "请假单3",
        },
      ],
      list: [
        {
          key: "活动细类",
          value: "终端陈列",
        },
        {
          key: "组织",
          value: "华南大区",
        },
        {
          key: "预估销售额",
          value: "728.00",
        },
        {
          key: "费用申请金额",
          value: "8个小时",
        },
        {
          key: "费用所属年月",
          value: "2020.09",
        },
        {
          key: "备注",
          value: "申请费用400",
        },
      ],
    };
  },
  methods: {
    handleClick(value) {
      this.current = value;
      console.log(value);
    },
  },
};
</script>
