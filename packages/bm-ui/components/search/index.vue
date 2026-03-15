<!--
 * @Author: chenlei
 * @Date: 2021-08-21 11:03:16
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-25 14:53:25
 * @Description:
-->
<template>
  <view :class="classNames(rootClassName, classObject, className)" :style="customStyle">
    <view class="bm-filter-wrap" v-if="filter('change').length > 0 || isMore">
      <view class="bm-filter-box">
        <view v-for="option in filter('change')" :key="option.type">
          <component :is="option.type" v-bind="option" :on-change="(data) => onChange(data, option)" />
        </view>
      </view>
      <view v-if="isMore" class="bm-filter-btn" @tap="doDrawer">
        筛选
        <view>
        <bm-icon type="bm-screen" /></view>
      </view>
    </view>
    <view class="option-item" v-for="(optionItem, optionIndex) in options" :key="optionIndex">
      <bm-search-input v-if="isSearch && optionItem.trigger === 'search'" v-bind="search"
        :on-change="(data) => handleInputChange(data)" />
      <bm-search-tag v-if="isTag && optionItem.trigger === 'tag'" v-bind="tag" :value="controlParams.tagValue"
        :on-change="(data) => handleTagChange(data)" />
    </view>
    <bm-search-drawer :show="isShow" v-bind="moreOption" :on-change="(data) => handleDrawerChange(data)"
      @doDrawer="doDrawer" />
  </view>
</template>

<script>

import Search from "./index";
export default Search;

</script>
