<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:42
 * @LastEditTime: 2021-09-22 14:32:33
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\index.vue
-->
<template>
<div class="schedule">
    <!-- 头部搜索 -->
    <div class="schedule-top">
        <div class="search">
            <AtIcon value="search" size="30" color="#fff"></AtIcon>
            <input name="value1" type="text" placeholder="请输入流程信息查询" v-model="search" />
            <span class="search-btn" @click="searchFn">搜索</span>
        </div>
        <div class="flex-content" @click="showPopup">
            筛选<img src="../../assets/images/schedule/top-icon.png" />
        </div>
    </div>
    <div style="height: 58px"></div>
    <!-- 列表 -->
    <VloadRefresh ref="loadRefresh" :pageNo="page.pageNum" backgroundCover="#F8F8F8" :totalPageNo="page.total" @loadMore="loadMore" :isKong="true">
        <view slot="content-list">
            <div class="sent-list">
                <div class="items">
                    <div class="item" v-for="(vo, inx) in items" :key="inx" @click="goUrl(vo)">
                        <div class="item-one item-public">
                            <div class="title">
                                <span class="title-border"></span> {{ vo.processName }}
                            </div>
                            <div class="one-status" :class="[
                    { 'one-status3': vo.bpmStatus == 3 },
                  ]">{{ status[vo.bpmStatus] }}</div>
                        </div>
                        <div class="item-two item-public">
                            <div class="label">申请人</div>
                            <div class="value">{{ vo.createName }}</div>
                        </div>
                        <div class="item-three item-public">
                            <div class="label">申请时间</div>
                            <div class="value">{{ vo.createTime }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </view>
    </VloadRefresh>
    <!-- 筛选条件 -->
    <AtDrawer :show="isShow" mask right :onClose="onClose">
        <drawer @submitFn="submitFn" />
    </AtDrawer>
</div>
</template>

<script>
import VloadRefresh from "../components/v-load-refresh/index.vue";
import {
    AtInput,
    AtForm
} from "taro-ui-vue";
import {
    AtDrawer
} from "taro-ui-vue";
import {
    AtIcon
} from "taro-ui-vue";
import vDate from "../components/v-date/index.vue";
import drawer from "../components/v-drawer/index.vue";
import Taro from "@tarojs/taro";
import request from "../../utils/request";
import {
    list
} from "../../api";
import "./index.scss";
export default {
    components: {
        AtInput,
        AtForm,
        AtIcon,
        vDate,
        AtDrawer,
        drawer,
        VloadRefresh,
    },
    data() {
        return {
            ternminalChannel: [],
            page: {
                pageSize: 10,
                pageNum: 1,
                total: 0,
            },
            typeActive: 0,
            value: "",
            form: {
                star: "",
                end: "",
            },
            search: "",
            isShow: false,
            status: [],
            items: [{
                    title: "定额活动申请",
                    status: 0,
                    sqr: "智亚楠",
                    sqsj: "2021-09-09 18:00:00",
                },
                {
                    title: "定额活动申请",
                    status: 0,
                    sqr: "智亚楠",
                    sqsj: "2021-09-09 18:00:00",
                },
                {
                    title: "定额活动申请",
                    status: 0,
                    sqr: "智亚楠",
                    sqsj: "2021-09-09 18:00:00",
                },
                {
                    title: "定额活动申请",
                    status: 0,
                    sqr: "智亚楠",
                    sqsj: "2021-09-09 18:00:00",
                },
                {
                    title: "定额活动申请",
                    status: 0,
                    sqr: "智亚楠",
                    sqsj: "2021-09-09 18:00:00",
                },
            ],
        };
    },
    created() {
        this.getList();
        this.getDictData();
    },
    methods: {
        searchFn() {
            this.getList()
        },
        async getDictData() {
            this.ternminalChannel = await this.$store.dispatch("dict/getDictData", {
                dictTypeCode: "process_instance_approval_status",
            });
            const newRes = [];
            this.ternminalChannel.forEach((v) => {
                newRes.push(v.dictValue);
            });
            this.status = newRes
        },
        //获取数据
        async getList() {
            let parmas = {
                code: "",
                processName: this.search,
                ...this.page,
            };
            const res = await request.post(list.DB_POST, parmas);
            if (res) {
                this.items = res.data
            }
        },
        //分页加载更多
        loadMore() {
            let vmx = this;
            vmx.page.pageNum = ++vmx.page.pageNum;
            setTimeout(() => {
                let parmas = {
                    code: "",
                    ...vmx.page,
                };
                const res = request.post(list.DB_POST, parmas);
                if (res) {
                    vmx.page.total = res.count;
                    for (let item of res.data) {
                        vmx.items.push(item);
                    }
                    vmx.$refs.loadRefresh.loadOver();
                }
            }, 0);
        },
        // 筛选提交
        submitFn(val) {
            this.isShow = false;
        },
        goUrl(vo) {
            Taro.navigateTo({
                url: `views/schedule/details/index?id=${vo.crmProcessInstanceId}`,
            });
        },

        showPopup() {
            this.isShow = true;
        },
        onClose() {
            this.isShow = false;
        },
        handleInput() {},
    },
};
</script>
