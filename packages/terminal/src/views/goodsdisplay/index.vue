<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-18 17:46:00
 * @Description: 商品陈列
-->
<template>
  <bm-layout class="goodsdisplay-wrapper" title="陈列任务" :header="true">
    <view class="goodsdisplay-header">
      <at-tabs :tab-list="tabList"  :current="current" :on-click="handleClick">
        <at-tabs-pane :index="0"  :current="current" >
          <bm-scroll-view  v-if="current === 0">
            <goodsdisplay-list
              :list-type="current"
              :approve-status="current"
              :dataSourse="dataSourse"
            />
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :index="1"  :current="current" >
          <bm-scroll-view v-if="current === 1">
            <goodsdisplay-list
              :list-type="current"
              :approve-status="current"
              :dataSourse="dataSourse"
            />
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane  :current="current" :index="2">
          <bm-scroll-view  v-if="current === 2">
            <goodsdisplay-list
              :list-type="current"
              :approve-status="current"
              :dataSourse="dataSourse"
            />
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane  :current="current" :index="3">
          <bm-scroll-view v-if="current === 3">
            <goodsdisplay-list
              :list-type="current"
              :approve-status="current"
              :dataSourse="dataSourse"
            />
          </bm-scroll-view>
        </at-tabs-pane>
      </at-tabs>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import request from "@/utils/request";
import { goods } from "@/api";
import List from "./component/list/index.vue"; // 商品列表组件
import "./index.scss";
// import { findValueByObj } from "../../utils/common";
import { mapState } from 'vuex'
const { GOODS_LIST } = goods; //商品详情URL地址
export default {
  name: "Goodsdisplay",
  components: {
    "goodsdisplay-list": List,
  },
  data() {
    return {
      url: GOODS_LIST,
      current: 0,
      tabList: [
        { title: "待执行"},
        { title: "待审核"},
        { title: "已完成" },
        { title: "已驳回" },
      ],
      dataSourse: [], //子组件数据
      isOpened: false,
      displayTaskStatus: [],
      controlParams: {
        tagValue: "2",
      },
      params: {
        taskStatus: "running",
        terminalCode: "",
      },
      taskStatusData: [],
    };
  },
  computed: mapState([
    'dict',
    'terminalVoItem'
  ]),
  onShow() {
    this.handleClick(this.current );
  },
  async created() {
    this.displayTaskStatus = this.dict.dicts['displayTaskStatus'] || [];
    this.params.terminalCode = wx.getStorageSync('userInfo').participatorCode
    const res = await this.$store.dispatch("dict/getDictData", {
      dictTypeCode: "DisplayTaskStatus",
    });
    this.taskStatusData = res.map((v) => {
      return {
        ...v,
        colorType: this.getColorType(v.value),
      };
    });

  },
  mounted() {},
  methods: {
    getColorType(value) {
      let color;
      switch (value) {
        case "2":
        case "3":
        case "4":
        case "6":
          color = "red";
          break;
        case "5":
          color = "red";
          break;
      }
      return `bm-color-${color}`;
    },
    async getData(prames) {
      console.log(prames);
      // const _this = this;
      // let res = [
      //   {
      //     title: "-",
      //     content: [
      //       {
      //         title: "本次执行时间段",
      //         field: "taskStartTime-taskEndTime",
      //       },
      //       // { title: "驳回时间", field: "rejectTime" },
      //       // { title: "状态", field: "taskStatus", className: "pass"},
      //       // { title: "备注", field: "remark" },
      //       { type: "line" },
      //       // { title: "协议模版名称", field: "templateName" },
      //       // {
      //       //   title: "协议时间",
      //       //   field: "effectiveStartTime-effectiveEndTime",
      //       // },
      //       // {
      //       //   title: "协议是否绑定销量",
      //       //   field: "bindSaleStatus",
      //       //   type: "select",
      //       //   dictCode: "BindStatus",
      //       // },
      //     ],
      //   },
      // ];
      const result = await request.get(this.url, {...this.params, ...prames,});
      const _result = result && result !== true ? result : [];
      // this.tabList = this.tabList.map((element, i) => {
      //   if (element.value == this.tabList[Number(this.current)].value) {
      //     element.title = element.title.replace(/ *\([^)]*\) */g,"") + `(${_result.length})`;
      //   }
      //   return element;
      // });
      const newres = _result.map((item, index) => {
        const time = new Date().getTime()
        const taskStartTime = new Date(item.taskStartTime).getTime()
        const taskEndTime = new Date(item.taskEndTime).getTime()
        const openStatus = time < taskStartTime ? '未开始' : time > taskEndTime ? '已过期' : this.current === 0 ? '去执行' : '重新提交'
        return {
          ...item,
          openStatus,
        };
      });
      this.dataSourse = newres;
      console.log(newres, 'newres ->>>>>>')
      return newres;
    },
    handleClick(value) {
      this.current = value;
      console.log( this.current);
      // let taskStatus = this.tabList[Number(value)].value;
      let taskStatus = '';
      let auditStatus = '';
      let execStatus = '';
      switch (value) {
        case 0:
          taskStatus = "running";
          execStatus = 'default';
          auditStatus = 'audit_default';
          break;
        case 1:
          execStatus = "executed"
          auditStatus = "audit_default"
          break;
        case 2:
          auditStatus = "audit_pass"
          break;
        case 3:
          auditStatus = "audit_reject"
          break;
        default:
          console.log("测试");
      }
      this.getData({ taskStatus, auditStatus, execStatus });
    },
  },
};
</script>
