<!--
 * @Author: chenlei
 * @Date: 2021-08-17 09:17:06
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-11 09:47:01
 * @Description:
-->
<template>
  <view :class="classNames" :style="customStyle">
    <bm-search v-show="filter && Object.keys(filter).length" :options="filter" :on-change="handleChange"
      :controlParams="controlParams" />
    <scroll-view :scroll-y="true" scroll-with-animation :style="scrollViewStyle" :scroll-top="scrollTop"
      :lower-threshold="threshold" :upper-threshold="threshold" @scrolltolower="onLower" @scrolltoupper="onUpper">
      <component :is="componentName" v-if="typeof componentName !== 'undefined'" :data="data" />
      <slot :data="data" />
      <at-load-more v-if="data && data.length !== 0 && data.length > 0 && page.current * page.size < page.total"
        :status="loaded" />
    </scroll-view>
  </view>
</template>
<script>
import ScrollView from "./index";
export default ScrollView;
</script>
