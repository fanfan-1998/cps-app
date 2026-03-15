<!--
 * @Author: 程新智
 * @Date: 2021-09-16 17:57:50
 * @LastEditTime: 2021-09-22 14:51:37
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\index.vue
-->
<template>
<div class="schedule-details">
    <AtTabs :swipeable="false" :current="current1" :tabList="tabList1" :onClick="handleClick">
        <AtTabsPane :current="current1" :index="0">
            <tab1 v-if="Object.keys(tab1Data).length>0" :tab1Data='tab1Data' />
            <div class="tab1-btn">
                <AtButton>驳回</AtButton>
                <AtButton :onClick="backFn">回退</AtButton>
                <AtButton :onClick="sendFn">抄送</AtButton>
                <AtButton>签批</AtButton>
            </div>
        </AtTabsPane>
        <AtTabsPane :current="current1" :index="1">
            <tab2 />
        </AtTabsPane>
        <AtTabsPane :current="current1" :index="2">
            <img class="tab3-img" src="../../../assets/images/schedule/lct.jpg" />
        </AtTabsPane>
    </AtTabs>
    <!-- 回退弹窗 -->
    <AtModal :isOpened="isOpened" class="self-modal">
        <AtModalHeader class="self-title">选择回退流程节点</AtModalHeader>
        <AtModalContent>
            <!-- 内容 -->
            <back :list="lcList" @avtiveFn="avtiveFn" />
        </AtModalContent>
        <AtModalAction>
            <Button class="self-back" @click="isOpenedFn">返回</Button>
            <Button class="self-submit" @click="isOpenedFn">确定</Button>
        </AtModalAction>
    </AtModal>
    <!-- 抄送弹窗 -->
    <AtModal :isOpened="isOpenedSend" class="self-modal">
        <AtModalHeader class="self-title">选择抄送用户</AtModalHeader>
        <AtModalContent>
            <!-- 内容 -->
            <send />
        </AtModalContent>
        <AtModalAction>
            <Button class="self-back" @click="isOpenedSendFn">返回</Button>
            <Button class="self-submit" @click="isOpenedSendFn">确定</Button>
        </AtModalAction>
    </AtModal>
</div>
</template>

<script>
import "./index.scss";
import tab1 from "./tab1/index";
import tab2 from "./tab2/index";
import back from "./tab1/back/index";
import send from "./tab1/send/index";
import request from "../../../utils/request";
import Taro from "@tarojs/taro";
import {
    details
} from "../../../api";
import {
    AtTabs,
    AtTabsPane,
    AtModal,
    AtModalHeader,
    AtModalContent,
    AtModalAction,
    AtButton,
} from "taro-ui-vue";
export default {
    components: {
        AtTabs,
        AtTabsPane,
        tab1,
        tab2,
        AtModal,
        AtModalHeader,
        AtModalContent,
        AtModalAction,
        AtButton,
        back,
        send,
    },
    data() {
        return {
            tab1Data:{},//tab1数据
            id:"",
            isOpened: false,
            isOpenedSend: false,
            lcList: ["经理审批", "领导审批"],
            current1: 0,
            tabList1: [{
                    title: "单据信息",
                },
                {
                    title: "流程日志",
                },
                {
                    title: "流程图",
                },
            ],
        };
    },
    created() {
        let {
            router: {
                params
            },
        } = Taro.getCurrentInstance();
        this.id = params.id;
        this.getList(this.id)

    },
    methods: {
        //获取数据
        async getList(id) {
            let parmas = {
                getApiTime: Date.parse(new Date()),
                crmProcessInstanceId: id,
            };
            const res = await request.get(details.getProcessSummary_GET, parmas);
            if (res) {
              this.tab1Data = res
            }
        },
        getProcessFormParam() {},
        getQuery() {},
        backFn() {
            this.isOpened = true;
        },
        sendFn() {
            this.isOpenedSend = true;
        },
        isOpenedSendFn() {
            this.isOpenedSend = false;
        },
        isOpenedFn() {
            this.isOpened = false;
        },
        handleClick(value) {
            this.current1 = value;
        },
        avtiveFn(inx) {
            console.log(inx);
        },
    },
};
</script>
