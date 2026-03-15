<!--
 * @Author: NeveSto
 * @Date: 2022-09-21 14:44:59
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-06-16 13:42:08
 * @Description:
-->

<template>
  <div class="approval">
    <AtTabs :current="current" scroll :tab-list="tabs" :onClick="tabsClick" />
    <div class="tag-content">
      <AtTag
        v-for="(tag, idx) in tagList_copy"
        :key="idx"
        :class="['tag-pry', tabCurrnt == idx ? 'active' : '']"
        :onClick="(tag) => tagClick({ tag, idx })"
        >{{ tag.title }}</AtTag
      >
    </div>
    <div class="search-cont">
      <div class="search">
        <AtIcon value="search" size="30" color="#3f3f3f"></AtIcon>
        <input
          type="text"
          placeholder="请输入流程信息查询"
          class="list-search-input"
          v-model="searchForm.processTitle"
        />
        <span class="search-btn" @click="handleClick(current, 1)">搜索</span>
      </div>
      <div class="flex-content" @click="showPopup">
        <img src="@/assets/images/schedule/top-icon.png" />
      </div>
    </div>
    <VloadRefresh
      ref="loadRefresh"
      :pageNo="page.page"
      backgroundCover="#F8F8F8"
      :totalPageNo="page.pages"
      @loadMore="loadMore"
      :heightReduce="160"
      :isKong="true"
    >
      <view slot="content-list">
        <div class="content-list">
          <ListItem
            :current="current"
            @click.native="goUrl(item)"
            :tagList="tagList"
            v-for="(item, idx) in listData"
            :data="item"
            :key="idx"
          />
        </div>
      </view>
    </VloadRefresh>
    <!-- 筛选条件 -->
    <!-- <AtDrawer :show="isShow" mask right :onClose="onClose" width="80%">
      <Drawer @submitFn="submitFn" @close="isShow = false" />
    </AtDrawer> -->
    <AtFloatLayout
      :is-opened="isShow"
      title="按条件筛选"
      :on-close="() => isShow = false">
        <Drawer @submitFn="submitFn" @close="isShow = false" />
    </AtFloatLayout>
  </div>
</template>

<script>
import { AtTabs, AtTag, AtDrawer, AtIcon ,AtFloatLayout} from "taro-ui-vue";
import VloadRefresh from "@/components/v-load-refresh/index.vue";
import ListItem from "./components/list-item/index.vue";
import request from "@/utils/request";
import API from "@/api/list";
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
    AtFloatLayout
  },
  data() {
    return {
      current: 0,
      tabCurrnt: 0,
      tabs: [
        {
          title: "我的待办",
          value: "DB_GET",
        },
        {
          title: "我的已办",
          value: "YB_GET",
        },
        {
          title: "我的已发",
          value: "YF_GET",
        },
        {
          title: "沟通管理",
          value: "GT_GET",
        },
        {
          title: "我的抄送",
          value: "CS_GET",
        },
      ],
      tagList: [
        {
          title: "全部",
          value: "",
        },
        {
          title: "发起流程",
          value: "0",
        },
        {
          title: "待提交",
          value: "1",
        },
        {
          title: "审批中",
          value: "2",
        },
        {
          title: "审批通过",
          value: "3",
        },

        {
          title: "审批驳回",
          value: "4",
        },
        {
          title: "审批追回",
          value: "5",
        },
        {
          title: "关闭",
          value: "6",
        },
      ],
      gtTags: [
        {
          title: "全部",
          value: "",
        },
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
        processTitle: "",
        // processStatus: "2",
        // status: ''
      },
      isShow: false,
      listData: [],
      isOpened: false,
    };
  },
  created() {
    this.handleClick(0);
    this.getStatusList();
    this.filterTaglist(0);
  },
  methods: {
    // 不同类型tab下的筛选状态标签不一致
    filterTaglist(current) {
      if (current == 0) {
        this.tagList_copy = [];
      } else if (current == 3) {
        this.tagList_copy = this.gtTags;
      } else {
        this.tagList_copy = this.tagList.filter((e) =>
          ["","2", "3", "4", "5"].includes(e.value)
        );
      }
    },
    // 获取审批状态
    async getStatusList() {
      const res = await request.get(
        "/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions",
        {
          dictTypeCode: "bpm_process_status",
        }
      );
    },
    // 各列表接口不一致
    async handleClick(current, page = 1, type = "reset") {
      if (type === "reset" || page == 0) {
        this.listData = [];
      }
      // this.tabCurrnt = 0;
      // 排除字段
      let params = {
        processTitle: this.searchForm.processTitle,
      };
      if (this.current == 3) {
        params.status = this.searchForm.status;
      } else if (![0, 3].includes(this.current)) {
        params.processStatus = this.searchForm.processStatus;
      }
      const url = this.tabs[current].value;
      this.page.page = page;

      const _params = Object.assign({}, params, this.page);
      const res = await request.get(API[url], _params);
      const records = res.records || [];
      this.listData = [...this.listData, ...records];
      this.page.total = res.total;
      this.page.pages = res.pages;
      return;
    },
    // 不同类型tab
    tabsClick(current) {
      this.current = current;
      if (this.current == 3) {
        this.searchForm.status = "";
      } else {
        this.searchForm.processStatus = "";
      }
      this.page.pages = 0;
      this.tabCurrnt = 0;
      this.filterTaglist(current);
      this.handleClick(current);
    },
    // 不同状态tag切换
    tagClick({ tag, idx }) {
      this.page.pages = 0;
      this.searchForm.status = this.tagList_copy[idx].value;
      this.searchForm.processStatus = this.tagList_copy[idx].value;
      this.handleClick(this.current);
      this.tabCurrnt = idx;
    },
    // 加载更多
    loadMore() {
      this.page.page += 1;
      this.handleClick(this.current, this.page.page, "more");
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
      this.handleClick(this.current);
    },
    // 详情跳转
    goUrl(val) {
      const obj = ["ready", "dealt", "sended", "reply", "copy"];
      val._type = obj[this.current];
      let params = JSON.stringify({
        _type: val._type,
        processInstanceId: val.processInstanceId,
        status: val.status,
        taskId: val.taskId,
        replyContent: val.replyContent,
        content: val.content,
        createName: val.createName,
        createTime: val.createTime,
        processName: val.processTitle,
        businessFormNo: val.businessFormNo,
      });
      Taro.navigateTo({
        url: `pages/index/details/index?data=${params}`,
      });
    },
  },
};
</script>
