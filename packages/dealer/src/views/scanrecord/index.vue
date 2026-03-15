<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-08 16:19:30
 * @Description: 扫码记录
-->

<template>
  <bm-layout class="scanrecord-wrapper" title="扫码记录" :header="true">
    <view
      class="scanrecord"
      v-for="(item, index) in data"
      :key="index"
      @tap="() => goPage(item)"
    >
      <view class="left">
        <img class="img" :src="item.img" />
        <span>{{ item.title }}</span>
      </view>
      <view class="right"><bm-icon type="bm-right-line" /></view>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
// import "./index.scss";
export default {
  name: "Scanrecord",
  components: {},
  data() {
    return {
      data: [
        {
          title: "扫码入库记录",
          img: require("../../assets/images/warehousing.png"),
          path: "/views/scan-list/index?pageStatus=1",
        },
        {
          title: "扫码出库记录",
          img: require("../../assets/images/exwarehouse.png"),
          path: "/views/scan-list/index?pageStatus=0",
        },
      ],
    };
  },
  created() {},
  mounted() {},
  methods: {
    goPage(item) {
      if (item.path) {
        Taro.navigateTo({ url: item.path });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.scanrecord-wrapper {
  .bm-body {
    padding: 24px;
    box-sizing: border-box;
  }
  .scanrecord {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 88px;
    background: #ffffff;
    border-radius: 8px;
    font-size: 28px;
    padding: 0 30px;
    margin-bottom: 24px;
    .left {
      display: flex;
      align-items: center;
      .img {
        width: 34px;
        height: 34px;
        margin-right: 16px;
      }
    }
    .right {
      .bm-icon {
        color: #b9b9b9;
      }
    }
  }
}
</style>
