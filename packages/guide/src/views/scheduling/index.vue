<template>
  <bm-layout
    title="排班管理"
    :header="true"
    class-name="scheduling-box"
  >
    <div class="list-box">
      <view
        class="list-item"
        v-for="(item,index) in pageData"
        :key="index"
        @tap="onClick(item.path)"
      >
        <div class="list-left">
          <span :class="item.iconClassName"></span>
          <div class="list-left-text">{{item.text}}</div>
        </div>
        <span class="icon icon-arrRight"></span>
      </view>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss"
export default {
  name: "scheduling",
  data() {
    return {
      pageData: [
        {
          text: "查看排班周视图",
          iconClassName: "icon-view",
          path: ""
        },
        {
          text: "查看排班申请",
          iconClassName: "icon-apply",
          path: "/views/scheduling/scheduling-list/index"
        },
      ]
    }
  },
  methods: {
    onClick(iconUrl) {
      if (iconUrl !== "") {
        Taro.navigateTo({
          url: iconUrl
        });
      }
    }
  }
}
</script>