<template>
  <bm-layout class="resources-wrapper" title="签收任务" :header="true">
    <view class="resources-header">
      <at-tabs :current="current" :tab-list="tabList" :on-click="handleClick">
        <at-tabs-pane :current="current" :index="0">
          <bm-scroll-view v-if="current === 0">
            <resources-list
              :approve-status="current"
              :dataSourse="dataSourse"
            ></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="1">
          <bm-scroll-view v-if="current === 1">
            <resources-list
              :approve-status="current"
              :dataSourse="dataSourse"
            ></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="2">
          <bm-scroll-view v-if="current === 2">
            <resources-list
              :approve-status="current"
              :dataSourse="dataSourse"
            ></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="3">
          <bm-scroll-view v-if="current === 3">
            <resources-list
              :approve-status="current"
              :dataSourse="dataSourse"
            ></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
      </at-tabs>
    </view>
  </bm-layout>
</template>

<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { resources } from "@/api";
import "./index.scss";
import List from "./component/list/index.vue"
const { RESOURCES_LIST } = resources; // 资源签收列表
export default {
  name: "resourse_index",
  components: {
    "resources-list": List,
  },
  data() {
    return {
      url: RESOURCES_LIST,
      current: 0,
      tabList: [
        { title: "全部", value: "0" },
        { title: "待签收", value: "1" },
        { title: "已签收", value: "2" },
        { title: "已过期", value: "3" }
      ],
      dataSourse: [],
    }
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance() as any;
    params.current ? this.current = Number(params.current ): '';
    this.getData(this.current);
  },
  watch: {
    current(val) {
      console.log("current>>>", val);
    }
  },
  methods: {
    handleClick(value) {
      this.current = value;
      this.getData(value);
    },
    async getData(prames) {
      console.log(prames);
      let url = this.url + '?queryFlag=H5'
      if(prames === 1) {
        url =url + '&signTaskStatusList=0&signTaskStatusList=3'
      } else if (prames === 0) {
      }else {
        url = url + '&signTaskStatusList=' + (prames - 1)
      }

      console.log(url);
      const res = await request.get(url);
      if (prames>=0){
        this.tabList = this.tabList.map((element, i) => {
          if (element.value == this.tabList[Number(this.current)].value) {
            element.title = element.title.replace(/ *\([^)]*\) */g,"") + `(${res.total || 0})`;
          }
          return element;
        });
      }
      let data = [];
      res.records.map(v => {
        const item = v;
        let signTaskStatus = null;
        let taskdetail = [];//加商品图片明细
        // 签收状态：0 未签收；1已签收 2 已过期
        switch(item.signTaskStatus){
          case 0:
            signTaskStatus = "未签收"
            break;
          case 1:
            signTaskStatus = "已签收"
            break;
          default:
            signTaskStatus = "已过期"
        }
        if (item.signTaskActivityDetails !== null){
          item.signTaskActivityDetails.map(d => {
            taskdetail.push(d);
          })
        }
        let column = {
          title: item.signTaskName,
          ...item,
          content: [
            {
              type: "line",
            },
            // {
            //   type: 'row',
            //   field: "taskStatus",
            //   hidden: false,
            //   title: "签收状态",
            //   value: signTaskStatus,
            // },
            {
              type: "row",
              field: "taskStartTime-taskEndTime",
              hidden: false,
              title: "签收时间段",
              value: item.signTaskStartTime.substr(0,10)+" 至 "+item.signTaskEndTime.substr(0,10),
            },
            {
              type: "row",
              field: "createTime",
              hidden: item.signTaskStatus === 0 ? true : false,
              title: "签收时间",
              value: item.createTime
            },
            {
              type: 'table',
              field: "resourcesInfo",
              hidden: false,
              title: "资源签收信息",
              value: {
                columns: [
                  {
                    title: "资源名称",
                    render: true,
                    dataIndex: 'signResourceName',
                  },
                  {
                    title: "资源数量",
                    render: true,
                    dataIndex: 'quantity',
                  },
                  {
                    title: "资源单位",
                    render: true,
                    dataIndex: 'saleUnit',
                  },
                  {
                    title: "资源图片",
                    render: true,
                    dataIndex: 'urlPath',
                  },
                ],
                dataSource: taskdetail ? taskdetail: null
              }
            },
            {
              type: 'button',
              hidden: false,
              btnText: item.signTaskStatus === 0 ? '点击签收' : '查看详情'
            }
          ],
          id: item.id,
        }
        data.push(column);
      });
      this.dataSourse = data;
      return data;
    }
  }
}
</script>
