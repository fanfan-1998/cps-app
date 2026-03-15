<!--
 * @Author: Tang Hao
 * @Date: 2023-06-26 10:31:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 18:07:49
 * @Description: 
-->
<template>
  <bm-layout title="客户管理" :header="true" class-name="">
    <view class="activity-box">
      <bm-scroll-view
        ref="scrollView"
        :data-source-url="url"
        :default-params="params"
      >
        <template v-slot="{ data }">
          <!-- 统计 -->
          <view class="statistics">
            <view class="statistics-item">
              <view class="number">{{ total }} 人</view>
              <view class="title"> 总人数 </view>
            </view>
            <view class="statistics-item">
              <view class="number">{{ today }} 人</view>
              <view class="title"> 今日新增 </view>
            </view>
          </view>
          <!-- 搜索框 -->
          <bm-search-input
            field="searchValue"
            placeholder="请输入终端名称"
            :on-change="(data) => handleInputChange(data)"
          />
          <!-- 列表 -->
          <list :data="data"></list>
          <!-- <bm-detailed-list :showTitle="false" :data="data" :rule="rule" /> -->
        </template>
      </bm-scroll-view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
// import ItemDetail from "./component/item/index.vue";
import list from "./component/list/index.vue";
import "./index.scss";
import { customer } from "@/api";
import request from "../../utils/request";

export default {
  name: "activity",
  components: {
    // "item-detail": ItemDetail,
    list: list,
  },
  data() {
    return {
      url: '/crm-mdm/v1/terminal/report/findByRelaCurTerminalDto',
      params: {
        sourceType: 'user_guide',
        sourceValue: '',
        userName: '',
        pageNumber: 1,
        pageSize: 10,
        terminalName: '',
      },
      total: 0,
      today: 0,
      positionCode: '',
      timer: null
    };
  },
  created() {
    const user = Taro.getStorageSync('userInfo') && Taro.getStorageSync('userInfo')
    this.params.sourceValue = user.participatorCode
    this.params.userName = user.account
    this.positionCode = user.positionCode
    this.getSumData();
  },
  methods: {
    // 搜索框事件
    handleInputChange(value) {
      if (this.timer) {
        clearTimeout(this.timer)
      }
      this.timer = setTimeout(() => {
        console.log("搜索框的值>>>", value);
        this.params.terminalName = value.searchValue
        this.handleSearch()
        clearTimeout(this.timer)
      }, 100)
      
    },
    // 筛选
    handleSearch() {
      this.params.pageNumber = 1
      this.$refs.scrollView.reload(this.params)
    },
    // 获取统计信息
    async getSumData() {
      const search = {
        code: this.positionCode,
      }
      const response = await request.get(customer.CUSTOMER_SUM, search)
      if (response) {
        this.total = response.total
        this.today = response.today
      }
    }
  },
};
</script>
