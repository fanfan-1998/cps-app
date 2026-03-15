<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-09 10:48:19
 * @Description: 定位地址
-->

<template>
  <bm-layout class="location-wrapper" title="定位地址" :header="true">
    <view class="bm-location-box">
      <iframe
        id="mapPage"
        width="100%"
        height="100%"
        frameborder="0"
        :src="`https://apis.map.qq.com/tools/locpicker?${newLocpicker}`"
      >
      </iframe>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
// import request from "../../utils/request";
// import bmApi from "../../configs/api/index";
import { stringify } from "@/utils/common";
import "./index.scss";

const locpicker = {
  key: process.env.LOCATION_APIKEY,
  referer: "blackpink", // 您的应用名称
  zoom: 16, // 缩放级别
  mapdraggable: 1, // 地图区域可拖动
  coord: "30.536512,104.068471", // 当前经纬度
  search: 1, // 显示搜索区域
  type: 1, // 表示该组件是以iframe内嵌页面的形式调用的
  radius: 2000, // 周边检索的半径1000-5000
};
export default {
  name: "Location",
  components: {},
  data() {
    return {
      newLocpicker: stringify(locpicker),
    };
  },
  created() {
    window.addEventListener(
      "message",
      (event) => {
        // 接收位置信息，用户选择确认位置点后选点组件会触发该事件，回传用户的位置信息
        var loc = event.data;
        if (loc && loc.module == "locationPicker") {
          //防止其他应用也会向该页面post信息，需判断module是否为'locationPicker'
          const poiaddress = loc.poiaddress;
          var reg = /.+?(省|市|自治区|自治州|县|区)/g;
          const poiname = poiaddress.match(reg) ?  poiaddress.match(reg).slice(0,3) : [];
          this.$store.commit("setLocation", {
            ...loc,
            poiPlace: poiname.toString().replace(/,/g, " "),
            poiaddress: poiaddress.replace(
              poiname.toString().replace(/,/g, ""),
              ""
            ),
          });
          Taro.redirectTo({
            url: `/views/register/index`,
          });
        }
      },
      false
    );
  },
  mounted() {},
  methods: {},
};
</script>
