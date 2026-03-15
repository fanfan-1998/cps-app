<!--
 * @Author: 程新智
 * @Date: 2021-09-15 11:42:08
 * @LastEditTime: 2021-09-17 20:10:00
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \approval\src\pages\index\index.vue
-->
<template>
  <div class="approval">
    <div
      class="item"
      v-for="(vo, inx) in menu"
      :key="inx"
      @click="goUrl(vo.url)"
    >
      {{ vo.title }}
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import { AtButton } from "taro-ui-vue";
import "./index.scss";
export default {
  components: {
    AtButton,
  },
  data() {
    return {
      menu: [
        {
          title: "待办事项",
          url: "views/schedule/index",
        },
        {
          title: "已办事项",
          url: "views/finished/index",
        },
        {
          title: "已发事项",
          url: "views/sent/index",
        },
        {
          title: "我的抄送",
          url: "views/send/index",
        },
        {
          title: "提交审批",
          url: "views/submitApproval/index",
        },
        {
          title: "出差报销",
          url: "views/travelReimbursement/index",
        },
      ],
    };
  },
  methods: {
    goUrl(url) {
      Taro.navigateTo({
        url: url,
      });
    },
  },
};
</script>
