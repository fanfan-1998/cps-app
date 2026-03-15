<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 16:58:10
 * @Description: 赠品记录
-->
<template>
  <bm-layout class="scanrecord-wrapper" title="赠品记录" :header="true">
    <view class="scanrecord">
      <bm-scroll-view
        :filter="filter"
        :data-source-url="getUrl()"
        :default-params="params"
      >
        <template v-slot="{ data }">
          <bm-detailed-list :data="scanrecordData" :rule="scanrecordRule">
            <template #rowFooter="{ dataItem }">
              <view
                class="button"
                v-if="
                  dataItem.giftName === '免费抽奖次数' || dataItem.status == '1'
                "
                @tap="() => btnClick(dataItem)"
                >{{ getBtnName(dataItem) }}</view
              >
            </template>
          </bm-detailed-list>
          <view class="no-scan-record" v-if="!scanrecordData.length">
            <view class="img" />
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

export default {
  name: "Scanrecord",
  components: {},
  data() {
    return {
      url: scan.SCAN_LIST,
      params: {},
      filter: [
        {
          trigger: "tag",
          field: "type",
          value: "",
          options: [
            {
              label: "全部",
              value: ""
            },
            {
              label: "待确认",
              value: "1"
            },
            {
              label: "已过期",
              value: "2"
            },
            {
              label: "已完成",
              value: "3"
            }
          ]
        }
      ],
      scanrecordData: [
        {
          name: '活动名称',
          img: 'img',
          status: '1'
        },
        {
          name: '活动名称',
          img: 'img',
          status: '2'
        },
        {
          name: '活动名称',
          giftName: '积分',
          img: 'img',
          status: '3'
        },
        {
          name: '活动名称',
          giftName: '免费抽奖次数',
          img: 'img',
          status: '3'
        },
      ],
      scanrecordRule: [
        { title: "活动名称", field: "name" },
        { title: "赠品名称", field: "giftName" },
        { title: "赠品图片", field: "img", type: 'images' },
        {
          type: "line",
        },
        {
          title: "中奖时间", field: "createTime", show(item, record, index) {
            return record.status == 1;
          },
        },
        {
          title: "确认时间", field: "createTime", show(item, record, index) {
            return record.status != 1;
          },
        },
        {
          title: "发火时间", field: "createTime", show(item, record, index) {
            return record.status != 1;
          },
        },
        {
          title: "完成时间", field: "createTime", show(item, record, index) {
            return record.status != 1;
          },
        },
        {
          title: "状态",
          field: "status",
          dictCode: "giftStatus",
        },
      ]
    };
  },
  computed: mapState(["app"]),
  methods: {
    getUrl() {
      return '';
    },
    getBtnName(item) {
      if (item.status == '1') {
        return '点击确认';
      }
      return '点击抽奖';
    },
    btnClick(item) {
      if (item.status == '1') {

      }
      if (item.giftName === '免费抽奖次数') {
        Taro.redirectTo({
          url: "/views/turntable/index",
        });
      }
    }
  },
};
</script>
