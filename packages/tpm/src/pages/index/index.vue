<!--
 * @Author: NeveSto
 * @Date: 2022-09-21 14:44:59
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-30 14:11:13
 * @Description:
-->

<template>
  <div class="approval">
    <AtTabs
      :current="current"
      scroll
      :tab-list="tabs"
      :on-click="tabsClick"
    />
    <div class="tag-content">
      <AtTag
        v-for="(tag, idx) in tagList"
        :key="idx"
        :class="['tag-pry', tabCurrnt == idx ? 'active' : '']"
        :on-click="(tag) => tagClick(idx)"
      >
        {{ tag.title }}
      </AtTag>
    </div>
    <div class="search-cont">
      <div class="search">
        <AtIcon
          value="search"
          size="30"
          color="#3f3f3f"
        />
        <input
          v-model="searchForm.activityTitle"
          type="text"
          placeholder="请输入活动信息查询"
        >
        <span
          class="search-btn"
          @click="handleClick(1)"
        >搜索</span>
      </div>
      <div
        class="flex-content"
        @click="showPopup"
      >
        <img src="@/assets/images/schedule/top-icon.png">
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
            :current="current"
            :tag-list="tagList"
            :data="item"
            @click.native="goUrl(item)"
          />
        </div>
      </view>
    </VloadRefresh>
    <!-- 筛选条件 -->
    <AtDrawer
      :show="isShow"
      mask
      right
      :on-close="onClose"
    >
      <Drawer
        @submitFn="submitFn"
        @close="isShow = false"
      />
    </AtDrawer>
  </div>
</template>

<script>
import { AtTabs, AtTag, AtDrawer, AtIcon } from "taro-ui-vue";
import VloadRefresh from "@/components/v-load-refresh/index.vue";
import ListItem from "./components/list-item/index.vue";
import request from "@/utils/request";
import API from "@/api/index";
import Taro from "@tarojs/taro";
import Drawer from "./components/list-drawer/index.vue";
import "./index.scss";
export default {
  components: {
    AtTabs,
    AtTag,
    VloadRefresh,
    AtDrawer,
    ListItem,
    AtIcon,
    Drawer,
  },
  data() {
    return {
      current: 0,
      tabCurrnt: 0,
      tabs: [
        {
          title:"待执行",
          value:"Y"
        },
        {
          title:"已完成",
          value:"N"
        }
      ],
      tagList: [
        {
          title:'TPM活动',
          value:'tpm',
        },
        {
          title:'陈列活动',
          value:'display',
        },
        {
          title:'费用活动',
          value:'cost',
        },
        {
          title:'方案活动',
          value:'scheme',
        },
      ],
      gtTags: [
        {
          title: "未确认",
          value: "1",
        },
        {
          title: "已确认",
          value: "2",
        },
      ],
      tagList_copy: [],
      page: {
        total: 0,
        pages: 1,
        size: 5,
        page: 1,
      },
      searchForm: {
        activityTitle: "",
      },
      isShow: false,
      listData: [],
      isOpened: false,
      urlParams:{},//url参数
    };
  },
  created() {
    let {
        router: {
            params
        },
    } = Taro.getCurrentInstance();
    params = JSON.parse(params.data);
    this.urlParams = params
    this.handleClick();
  },
  methods: {
    // 获取列表数据
    async handleClick(page = 1,type = "reset") {
      if (type === "reset" || page == 0) {
        this.listData = [];
      }
      // 根据选择的模块对应url
      const _subTag = this.tagList[this.tabCurrnt].value
      // 请求地址
      let _url = ''
      // 请求方式
      let _rtype = 'get'
      // 请求参数
      let newParams = {};
      if(_subTag === 'tpm'){
        // tpm活动
        _url = API.getTpmActList
        newParams = {
          ...this.searchForm,
          terminalCode:this.urlParams.terminalCode,
          isValid:"Y",
          actionName:this.searchForm.activityTitle,
        };
      }else if(_subTag === 'display'){
        // 陈列活动
        _url = API.getDisplay
        newParams = {
          ...this.searchForm,
          terminalCode:this.urlParams.terminalCode,
          status:'wait_execute',
        };
      }else if(_subTag === 'cost'){
        // 费用活动
        _url = API.getCost
        _rtype = 'post'
        newParams = {
          ...this.searchForm,
          activityType: "cost",
          clientCode: this.urlParams.terminalCode,
          clientType: "terminal",
          executed: false,
          stepCode: "sfa_step_code_cost",
          typeKey: null
        };
      }else if(_subTag === 'scheme'){
        // 方案活动
        _url = API.getProgrammeActivities
        _rtype = 'post'
        newParams = {
          ...this.searchForm,
          activityType: "scheme",
          clientCode: this.urlParams.terminalCode,
          clientType: "terminal",
          executed: false,
          stepCode: "sfa_step_code_def_programme",
          typeKey: null
        };
      }
      // 如果是已完成则条件参数-isExecute
      this.current !== 0 ? newParams.isExecute = 'Y':null;
      // 分页
      this.page.page = page;
      // 各种状态下的请求参数
      const _params = Object.assign({}, newParams, this.page);
      const res = await request[_rtype](_url, _params);
      const records = res.records || [];
      this.listData = [...this.listData, ...records];
      this.page.total = res.total;
      this.page.pages = res.pages;
      return;
    },
    // 不同类型tab
    tabsClick(current) {
      this.current = current;
      this.handleClick();
    },
    // 不同状态tag切换
    tagClick(idx) {
      this.page.pages = 0;
      this.tabCurrnt = idx;
      this.handleClick();
    },
    // 加载更多
    loadMore() {
      this.page.page += 1;
      this.handleClick(this.page.page);
    },
    onClose() {
      this.isShow = false;
    },
    showPopup() {
      this.isShow = true;
    },
    // 筛选提交
    submitFn(formData) {
      this.searchForm = Object.assign(this.searchForm, formData);
      this.isShow = false;
      this.handleClick();
    },
    // 详情跳转
    goUrl(val) {
      let params = JSON.stringify({
        terminalCode:this.urlParams.terminalCode,
        terminalName:this.urlParams.terminalName,
        actionCode:val.actionCode,
        actionName:val.actionName,
        actionDetailCode:val.actionDetailCode
      });
      Taro.navigateTo({
        url: `views/implement/index?data=${params}`,
      });
    },
  },
};
</script>
