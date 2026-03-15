<template>
  <bm-layout
    title="活动管理"
    :header="true"
    class-name="bm-layout-theme activity-box"
  >
    <!-- 搜索框 -->
    <bm-search-input
      field="searchValue"
      placeholder="请输入活动查询"
      :on-change="(data) => handleInputChange(data)"
    />
    <!-- 切换拦 -->
    <at-tabs :current="current" :tab-list="tabList" :on-click="tabClick">
      <at-tabs-pane :current="current" :index="0">
        <view v-if="current === 0">
          <item-detail
            field="list"
            :data="itemList"
            :on-change="(data) => itemClick(data)"
          ></item-detail>
        </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="1">
        <view v-if="current === 1">
        </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="2">
        <view v-if="current === 2">
        </view>
      </at-tabs-pane>
      <at-tabs-pane :current="current" :index="3">
        <view v-if="current === 3">
        </view>
      </at-tabs-pane>
    </at-tabs>
  </bm-layout>
</template>

<script>
  import Taro from "@tarojs/taro";
  import ItemDetail from "./component/item/index.vue"
  import "./index.scss"
  export default {
    name: 'activity',
    components: {
      "item-detail": ItemDetail
    },
    data() {
      return {
        isPartake: false,
        detailUrl: "/views/activity/detail/index",
        itemId: "",
        current: 0,
        tabList: [
          { title: "全部", value: "0" },
          { title: "待参与", value: "1" },
          { title: "已参与", value: "2" },
          { title: "已过期", value: "3" }
        ],
        itemList: [],
        interfaceData: [
          {
            title: "博智第一季度导购扫码活动",
            activityStatus: 0,
            explain: "导购只需要扫第八代五粮液即可获得高额回报和现金，那是不可能的",
            startTime: "2022-01-01至2022-10-01",
            partake: "2022-01-01至2022-10-01",
            activityDetail: {
              createTime: "2022-01-01 10:00:00"
            }
          },
          {
            title: "博智第一季度导购扫码活动",
            activityStatus: 1,
            explain: "导购只需要扫第八代五粮液即可获得高额回报和现金，那是不可能的",
            startTime: "2022-01-01至2022-10-01",
            partake: "2022-01-01至2022-10-01",
            activityDetail: {
              createTime: "2022-01-01 10:00:00",
              partakeTime: "2022-01-01 10:00:00"
            }
          },
          {
            title: "博智第一季度导购扫码活动",
            activityStatus: 2,
            explain: "导购只需要扫第八代五粮液即可获得高额回报和现金，那是不可能的",
            startTime: "2022-01-01至2022-10-01",
            partake: "2022-01-01至2022-10-01",
            activityDetail: {
              createTime: "2022-01-01 10:00:00"
            }
          }
        ]
      }
    },
    created() {
      this.getData()
    },
    methods: {
      // 搜索框事件
      handleInputChange(value) {
        console.log("搜索框的值>>>",value)
      },
      tabClick(value) {
        this.current = value;
      },
      itemClick(value){
        console.log("当亲选项的按钮被单击>>>>",value)
        if (this.interfaceData[value.list].activityStatus === 0) {
          console.log("点击参与");
          this.isPartake = true;
        } else {
          console.log("点击跳转详情，并携带id");
          this.jumpPage()
        }
      },
      // 跳转页面
      jumpPage() {
        Taro.navigateTo({
          url: this.detailUrl,
        });
      },
      // 获取数据
      getData() {
        let itemData = [];
        this.interfaceData.map(v => {
          const item = v;
          let footerInfo = [
            {
              topic: "创建时间：",
              text: item.activityDetail.createTime,
              className: "creatTime"
            }
          ];
          let titleLableText = "待参与",
              titleClassName = "title-label-bg0",
              btnText = "查看详情";
          if (item.activityStatus === 1) {
            titleLableText = "已参与"
            titleClassName = "title-label-bg1";
            footerInfo = [
              ...footerInfo,
              {
                topic: "参与时间：",
                text: item.activityDetail.partakeTime,
                className: "parkTime"
              }
            ]
          } else if (item.activityStatus === 2) {
            titleLableText = "已过期";
            titleClassName = "title-label-bg2"
          } else {
            btnText = "点击参与"
          }
          let d = {
            activityStatus: item.activityStatus,
            title: {
              label: titleLableText,
              text: item.title,
              className: titleClassName
            },
            entry: [
              {
                topic: "活动说明：",
                text: item.explain,
                className: "activityInfo"
              },
              {
                topic: "活动时间：",
                text: item.startTime,
                className: "dataTime"
              },
              {
                topic: "参与时间：",
                text: item.partake,
                className: "dataTime"
              }
            ],
            footer: {
              info: footerInfo,
              btn: {
                title: btnText
              }
            }
          }
          itemData.push(d);
        })
        console.log("传入组件数据>>>>", itemData);
        this.itemList = itemData
      }
    }
  }
</script>