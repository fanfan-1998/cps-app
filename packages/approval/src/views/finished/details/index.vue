<!--
 * @Author: 程新智
 * @Date: 2021-09-16 17:57:50
 * @LastEditTime: 2021-09-23 15:52:01
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\index.vue
-->
<template>
<div class="finished-details">
    <AtTabs :swipeable="false" :current="current1" :tabList="tabList1" :onClick="handleClick">
        <AtTabsPane :current="current1" :index="0">
            <tab1 />
            <div class="tab1-btn tab1-btn2">
                <AtButton :onClick="sendFn">抄送</AtButton>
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
        send
    },
    data() {
        return {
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
    methods: {
        //获取数据
        async getList() {
            let parmas = {
                getApiTime:1632291780274,
                crmProcessInstanceId:'21092211180008',
            };
            const res = await request.get(details.getProcessSummary_GET, parmas);
            if (res) {
              console.log(res);
            }
        },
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
    created(){
    //   this.getList()
    }
};
</script>
