<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-15 17:34:20
 * @Description: 终端清单
-->
<template>
  <bm-layout class="terminal-detailed-wrapper" title="终端清单" :header="true">
    <view class="detailed">
      <bm-scroll-view :data-source-url="getUrl()" :default-params="params">
        <template v-slot="{ data }">
          <bm-detailed-list
            :data="scanrecordData"
            :rule="scanrecordRule"
            :rowCheckedData="checkedDta"
          >
            <template #footer>
              <view class="right-box bm-color-red" @tap="onClick">删除</view>
            </template>
          </bm-detailed-list>
          <view class="no-scan-record" v-if="!scanrecordData.length">
            <view class="img" />
            暂无数据
          </view>
        </template>
      </bm-scroll-view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import { isEmpty } from '@/utils/common';

export default {
  name: "Scanrecord",
  components: {},
  data() {
    return {
      url: scan.SCAN_LIST,
      params: {},
      checkedDta: {
        checkable: true,
        checkedIcon: require('../../assets/images/radio-checked.png'),
        checkedNoneIcon: require('../../assets/images/radio-none.png'),
        onChecked(data) {
          this.onSelect(data);
        }
      },
      scanrecordData: [
        {
          terminalCode: 'ZD001',
          terminalName: '终端名称',
          terminalType: '1',
          info: '第七代物两夜'
        },
        {
          terminalCode: 'ZD001',
          terminalName: '终端名称',
          terminalType: '1',
          info: '第七代物两夜'
        },
      ],
      scanrecordRule: [
        { title: "终端编码", field: "terminalCode" },
        { title: "终端名称", field: "terminalName" },
        {
          title: "终端类型",
          field: "terminalType",
          dictCode: "giftStatus",
        },
        {
          title: "供货关系", field: "info"
        },

      ]
    };
  },
  computed: mapState(["app"]),
  methods: {
    getUrl() {
      return '';
    },
    onClick() {
    },
    onSelect({ checkedData, checkedKeys }) {
      console.log('checkedKeys>>', checkedData, checkedKeys);
    },
  },
};
</script>
