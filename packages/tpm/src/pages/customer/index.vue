<!--
 * @Author: NeveSto
 * @Date: 2022-09-21 14:44:59
 * @LastEditors: FengJie
 * @LastEditTime: 2022-12-08 15:47:12
 * @Description:
-->

<template>
  <div class="approval">
    <div class="search-cont">
      <div class="search">
        <AtIcon
          value="search"
          size="30"
          color="#3f3f3f"
        />
        <input
          v-model="searchForm.terminalName"
          type="text"
          placeholder="请输入终端名称查询"
        >
        <span
          class="search-btn"
          @click="handleClick(0)"
        >搜索</span>
      </div>
    </div>
    <VloadRefresh
      ref="loadRefresh"
      :page-no="page.page"
      background-cover="#F8F8F8"
      :total-page-no="page.pages"
      :height-reduce="160"
      :is-kong="true"
      @loadMore="loadMore"
    >
      <view slot="content-list">
        <div class="content-list">
          <ListItem
            v-for="(item, idx) in listData"
            :key="idx"
            :data="item"
            @click.native="goUrl(item)"
          />
        </div>
      </view>
    </VloadRefresh>
  </div>
</template>

<script>
import { AtIcon } from "taro-ui-vue";
import VloadRefresh from "@/components/v-load-refresh/index.vue";
import ListItem from "./components/list-item/index.vue";
import request from "@/utils/request";
import API from "@/api/index";
import Taro from "@tarojs/taro";
import {mapState} from "vuex"
import "./index.scss";
export default {
  components: {
    VloadRefresh,
    ListItem,
    AtIcon,
  },
  data() {
    return {
      page: {
        total: 0,
        pages: 1,
        size: 5,
        page: 1,
      },
      searchForm: {
        terminalName: "",
      },
      listData: [],
      isOpened: false,
    };
  },
  computed: {
    ...mapState([
      'userInfo'
    ]),
  },
  watch:{
    userInfo(val){
      console.log('val----->',val);
      if(val){
        this.handleClick();   
      }
    }
  },
  created() {
    if(Object.keys(this.userInfo).length !== 0){
      this.handleClick();
    }
  },
  methods: {
    // 各列表接口不一致
    async handleClick(page = 1) {
      if (page == 0) {
        this.listData = [];
      }
      // 组装查询参数
      let params = {
        ...this.searchForm,
        enableStatus:'009',
        userName:this.userInfo.userName,
        // userName:"18320983164",
      };
      this.page.page = page;

      const _params = Object.assign({}, params, this.page);
      const res = await request.get(API.getCustomer, _params);
      const records = res.records || [];
      records.length && records.forEach((val)=>{
        val.terminalTypeName = val.terminalType === '1'?'经销商门店':'直营门店';
      })
      this.listData = [...this.listData, ...records];
      this.page.total = res.total;
      this.page.pages = res.pages;
      return;
    },
    // 加载更多
    loadMore() {
      this.page.page += 1;
      this.handleClick(this.page.page);
    },
    // 筛选提交
    submitFn(formData) {
      this.searchForm = Object.assign(this.searchForm, formData);
      this.isShow = false;
      this.handleClick(0);
    },
    // 详情跳转
    goUrl(val) {
      let params = JSON.stringify({
        terminalCode:val.terminalCode,
        terminalName:val.terminalName,
      });
      Taro.navigateTo({
        url: `pages/index/index?data=${params}`,
      });
    },
  }
};
</script>
