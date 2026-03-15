/*
 * @Author: 李洋
 * @Date: 2021-08-03 16:21:00
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-25 19:48:37
 * @Description: file content
 */
import Vue from 'vue';
import { AtIcon, AtButton, AtActionSheet, AtActionSheetItem, AtTabs, AtTabsPane, AtTag, AtImagePicker, AtModal, AtModalHeader, AtModalContent, AtModalAction, AtLoadMore, AtDivider, AtActivityIndicator, AtInput, AtCalendar, AtTextarea, AtDrawer, AtCurtain, AtRadio, AtSwipeAction } from "taro-ui-vue";

import * as components from '@tarojs/components';
if(process.env.TARO_ENV === "h5") {
  Object.entries(components).forEach(([name, definition]) => {
    if ((definition !== null || definition !== void 0) && name) {
        const tagName = 'taro' + name.replace(new RegExp('([A-Z])', 'g'), '-$1').toLowerCase();
        const comp = Vue.extend(definition);
        Vue.component(tagName, comp);
    }
  });
}


Vue.component('at-icon', AtIcon);
Vue.component('at-button', AtButton);
Vue.component('at-action-sheet',AtActionSheet);
Vue.component('at-action-sheet-item',AtActionSheetItem);
Vue.component('at-tabs',AtTabs);
Vue.component('at-tabs-pane',AtTabsPane);
Vue.component('at-tag',AtTag);
Vue.component('at-image-picker', AtImagePicker);
Vue.component('at-modal', AtModal);
Vue.component('at-modal-header', AtModalHeader);
Vue.component('at-modal-content', AtModalContent);
Vue.component('at-modal-action', AtModalAction);
Vue.component('at-load-more',AtLoadMore);
Vue.component('at-divider', AtDivider);
Vue.component('at-activity-indicator', AtActivityIndicator);
Vue.component('at-input', AtInput);
Vue.component('at-calendar', AtCalendar);
Vue.component("at-textarea", AtTextarea);
Vue.component('at-drawer', AtDrawer);
Vue.component("at-curtain", AtCurtain);
Vue.component("at-radio", AtRadio);
Vue.component("at-swipe-action", AtSwipeAction);