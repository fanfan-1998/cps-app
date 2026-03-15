<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:27:27
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-09-19 10:58:57
 * @Description: 我的协议
-->
<template>
  <bm-layout
    title="我的协议"
    :header="true"
  >
    <view class="agreement">
      <at-tabs
        :current="current"
        :animated="false"
        :swipeable="false"
        :tab-list="tabList"
        :on-click="handleClick"
      >
        <at-tabs-pane
          :current="current"
          :index="0"
        >
          <bm-scroll-view
            v-if="current === 0"
            :data-source-url="url"
          >
            <template v-slot="{ data }">
              <agreement-list
                :data="data"
                :approve-status="current"
              />
            </template>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane
          :current="current"
          :index="1"
        >
          <bm-scroll-view
            v-if="current === 1"
            :onDataSourses="getData"
            :data-source-url="url"
          >
            <agreement-list
              :data="listData"
              :approve-status="current"
            />
          </bm-scroll-view>
        </at-tabs-pane>
      </at-tabs>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import List from "./component/list/index.vue"
import { agreement } from "@/api";
import "./index.scss"

const { AGGREEMENT_AWAIT, AGGREEMENT } = agreement;

export default {
  name: 'Agreement',
  components: {
    "agreement-list": List
  },
  data(){
    return {
      url: AGGREEMENT_AWAIT,
      current: 0,
      tabList: [
        { title: "待签署" },
        { title: "已签署" }
      ],
      listData: []
    }
  },
  created() {
    let { router: { params } } = Taro.getCurrentInstance();
    if(params.current == 1) {
      this.current = Number(params.current);
      this.url = AGGREEMENT
    }
  },
  methods: {
    handleClick(value) {
      if(value === 0) {
        this.url = AGGREEMENT_AWAIT
      } else if(value === 1) {
        this.url = AGGREEMENT
      }
      this.current = value
    },
    getData(data) {
      let list = [...data]
      list.forEach(item => {
        item.rewardStatisticsVos.sort((a,b) => {
          return a.flag - b.flag
        })
      })
      this.listData = list
    }
  }
}
</script>
