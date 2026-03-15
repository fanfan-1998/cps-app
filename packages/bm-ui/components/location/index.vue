<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-17 14:52:58
 * @Description: 地图定位
-->
<template>
  <bm-layout class="location-wrapper" :title="title" :header="header">
    <view :class="classNames()">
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

<script>
import Location from "./index";
export default Location;
</script>
