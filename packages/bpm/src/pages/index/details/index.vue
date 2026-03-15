<!--
 * @Author: 程新智
 * @Date: 2021-09-16 17:57:50
 * @LastEditTime: 2023-05-26 16:57:39
 * @LastEditors: yangzhang
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\index.vue
-->
<template>
  <div class="schedule-details">
    <AtTabs
      :swipeable="false"
      :current="current1"
      :tab-list="tabList1"
      :on-click="handleClick"
      tab-direction="horizontal"
    >
      <AtTabsPane
        :current="current1"
        :index="0"
      >
        <tab0
          ref="oneTable"
          :tab0data="{ row,type, _index:current1 }"
        />
      </AtTabsPane>
      <AtTabsPane
        :current="current1"
        :index="1"
      >
        <tab1
          v-if="Object.keys(row).length>0"
          ref="twoTable"
          :process-data="processData"
          :tab1data="{ row, type, view: view }"
        />
      </AtTabsPane>
      <AtTabsPane
        :current="current1"
        :index="2"
      >
        <tab2
          ref="threeTable"
          :row="{ ...row,type:type, _index:current1 }"
        />
      </AtTabsPane>
      <AtTabsPane
        :current="current1"
        :index="3"
      >
        <div
          v-if="diagramXML != ''"
          style="height:500px"
        >
          <tab3
            :diagram-x-m-l="diagramXML"
            :process-historics="processHistorics"
          />
        </div>
      </AtTabsPane>
    </AtTabs>
    <!-- 只有待办页面展示功能操作模块 -->
    <template v-if="type == 'ready'">
      <Operational
        :row="row"
        :type="type"
        @change="textChange"
      />
    </template>
    <div
      v-if="processTaskButtons.length && processTaskButtons.length > 0"
      :class="`tab1-btn ${type != 'ready' ? 'tab1-btn-view' : ''}`"
    >
      <div class="button-wrap">
        <AtButton
          v-for="item,index in processTaskButtons.slice(0,2)"
          :key="index"
          :on-click="() => buttonClick(item.buttonCode)"
        >
          {{ item.buttonDesc }}
        </AtButton>
        <AtButton
          v-show="processTaskButtons.length > 2"
          type="primary"
          :on-click="moreFn"
        >
          更多
        </AtButton>
      </div>
    </div>
    <!-- 更多动作面板 -->
    <AtActionSheet
      v-show="processTaskButtons.length > 2"
      :is-opened="isOpenedMore"
      :on-close="closeSheet"
      :on-cancel="closeSheet"
      cancel-text="取消"
    >
      <AtActionSheetItem
        v-for="item,index in processTaskButtons.slice(2, processTaskButtons.length)"
        :key="index"
        :on-click="() => buttonClick(item.buttonCode)"
      >
        {{ item.buttonDesc }}
      </AtActionSheetItem>
    </AtActionSheet>
    <!-- 上传文件弹窗 -->
    <AtModal
      :is-opened="isOpenedFile"
      class="self-modal"
    >
      <AtModalHeader class="self-title">
        上传文件
      </AtModalHeader>
      <AtModalContent>
        <!-- 内容 -->
      </AtModalContent>
      <AtModalAction>
        <Button
          class="self-back"
          @click="() => this.isOpenedFile = false"
        >
          返回
        </Button>
        <Button
          class="self-submit"
          @click="isOpenedFn(true)"
        >
          确定
        </Button>
      </AtModalAction>
    </AtModal>
    <!-- 回退弹窗 -->
    <AtModal
      :is-opened="isOpened"
      class="self-modal"
    >
      <AtModalHeader class="self-title">
        选择回退流程节点
      </AtModalHeader>
      <AtModalContent>
        <!-- 内容 -->
        <back
          :list="lcList"
          @avtiveFn="avtiveFn"
        />
      </AtModalContent>
      <AtModalAction>
        <Button
          class="self-back"
          @click="isOpenedFn(false)"
        >
          返回
        </Button>
        <Button
          class="self-submit"
          @click="isOpenedFn(true)"
        >
          确定
        </Button>
      </AtModalAction>
    </AtModal>
    <!-- 提示弹窗 -->
    <AtModal
      :is-opened="isOpenedTips"
      class="self-modal"
    >
      <AtModalHeader class="self-title tips-title">
        提示
      </AtModalHeader>
      <AtModalContent class="self-modal-tips">
        <!-- 内容 -->
        {{ modalTips }}
      </AtModalContent>
      <AtModalAction>
        <Button
          class="self-back"
          @click="() => this.isOpenedTips= false"
        >
          返回
        </Button>
        <Button
          class="self-submit"
          @click="() => this.callBackFn(null, this.tempParmas)"
        >
          确定
        </Button>
      </AtModalAction>
    </AtModal>
    <!-- 沟通弹窗 -->
    <AtModal
      :is-opened="isOpenedCommunica"
      class="self-modal"
    >
      <AtModalHeader class="self-title">
        发起沟通
      </AtModalHeader>
      <AtModalContent>
        <!-- 内容 -->
        <AtTextarea
          class="self-textarea"
          :value="communication.communicationContent"
          :on-change="areaChange"
          :max-length="200"
          placeholder="请输入..."
        />
        <div
          class="sel-modal-round"
          @click="() => {
            this.communication.needComplete = this.communication.needComplete == '009' ? '003' : '009';
          }"
        >
          <div class="sel-modal-checkbox">
            <input
              type="checkbox"
              :checked="communication.needComplete == '009'"
            >
            <label
              for="checkbox"
              :class="communication.needComplete == '009' ? 'check_label' : ''"
            />
          </div>
          <span>确认沟通后才能再审批</span>
        </div>
      </AtModalContent>
      <AtModalAction>
        <Button
          class="self-back"
          @click="() => handleCom(true)"
        >
          关闭
        </Button>
        <Button
          class="self-submit"
          @click="() => handleCom(false)"
        >
          确定
        </Button>
      </AtModalAction>
    </AtModal>
    <!-- 弹窗 -->
    <select-modal
      v-if="type == 'ready' && processTaskButtons.length > 0"
      :modal-config="modalConfig"
      :is-opened="isOpenedSend"
      :is-modal="false"
      @onClose="isOpenedSendFn"
      @onGet="onGet"
    />
    <AtToast
      :is-opened="isOpenedToast"
      :on-close="() => isOpenedToast = false"
      :text="toastText"
      :has-mask="true"
    />
    <AtImagePicker
      v-if="type == 'ready' && processTaskButtons.length > 0"
      ref="fileRef"
      :files="files"
      :on-change="fileChange"
    />
  </div>
</template>

<script>
import "./index.scss";

import tab0 from "./tab0/index";
import tab1 from "./tab1/index";
import tab2 from "./tab2/index";
import tab3 from './tab3/index';
import Operational from "../components/operational";
import back from "./tab1/back/index";
// import send from "./tab1/send/index";
import SelectModal from "../../../components/v-select-modal/index.vue";
import request from "../../../utils/request";
import Taro from "@tarojs/taro";
import {
    AtTabs,
    AtTabsPane,
    AtModal,
    AtModalHeader,
    AtModalContent,
    AtModalAction,
    AtButton,
    AtActionSheet,
    AtActionSheetItem,
    AtToast,
    AtTextarea,
    AtImagePicker
} from "taro-ui-vue";
export default {
    components: {
        AtTabs,
        AtTabsPane,
        tab0,
        tab1,
        tab2,
        tab3,
        AtModal,
        AtModalHeader,
        AtModalContent,
        AtModalAction,
        AtButton,
        AtActionSheet,
        AtActionSheetItem,
        back,
        AtToast,
        AtTextarea,
        AtImagePicker,
        SelectModal,
        Operational,
    },
    data() {
        return {
            tab1Data:{
                sss: 111
            },//tab1数据
            row: {},
            type: null, // 从哪里跳转过来的
            view: false, // 是否是查看状态
            isOpened: false, // 是否显示回退弹框
            isOpenedSend: false, // 是否显示选择用户弹框
            isOpenedMore: false, // 是否显示更多
            isOpenedToast: false, // 是否显示轻提示
            isOpenedCommunica: false, // 是否显示沟通弹框
            isOpenedTips: false, // 是否显示提示弹框
            isOpenedFile: false, // 是否显示文件弹框
            files: [], // 上传文件数据
            toastText: "", // 提示文字
            modalTips: "是否确认？", // 提示弹框文字
            lcList: [], // 回退节点数组
            current1: 0, // tab切换index
            tabList1: [
            { // tab栏
                    title: "审批摘要",
                },
            {
                    title: "单据信息",
                },
                {
                    title: "流程日志",
                },
                {
                    title: "流程图",
                },
            ],
            btnCodes: ["rejectProcessButtonStrategy", "approveProcessButtonStrategy",  "uploadProcessButtonStrategy" ,
             "communicationProcessButtonStrategy",  "assigneeProcessButtonStrategy", "copySendProcessButtonStrategy" ,
             "countersignProcessButtonStrategy",  "rollbackProcessButtonStrategy"], // 主要用来给按钮排序
            processTaskButtons: [], // 流程按钮数组
            modalConfig: { // 选择用户弹框配置
                title: null
            },
            processData: {}, // 流程数据
            remark: "", // 审批意见
            communication: { // 沟通数据
                communicationContent: "",
                needComplete: "003"
            },
            backNode: null, // 回退节点
            tempParmas: {}, // 暂存接口参数
            othersBtns: { // 从不同列表查看详情展示的不同按钮数据
                dealt: [{ buttonDesc: "取回", buttonCode: "retrieveProcessButtonStrategy" }],
                sended: [{ buttonDesc: "追回", buttonCode: "recoverProcessButtonStrategy" }],
                reply: [],
                copy: []
            },
            diagramXML:'',
            processHistorics: null
        };
    },
    created() {
        let {
            router: {
                params
            },
        } = Taro.getCurrentInstance();
        params = JSON.parse(params.data);
        // params = {
        //     taskId: "db125558-a799-11ed-90af-525400a95676"
        // };
        console.log(params);
        const { _type, ...others } = params || {};
        this.type = _type || null;
        this.view = _type == "ready" ? true : false;
        this.row = others;
        this.getList(this.row.taskId);
    },
    methods: {
        /**
         * @description: 根据taskId查询流程详情
         * @param {*} id 行数据的taskId
         */
        async getList(id) {
            let url = this.type == "sended"
            ?
            "/crm-workflow/v1/process/processDataDetail/findByProcessInstanceId"
            :
            "/crm-workflow/v1/process/processDataDetail/findByTaskId"
            let parmas = {
                taskId: id,
                processInstanceId: this.row.processInstanceId
            };
            const res = await request.get(url, parmas);
            if (res) {
                this.processData = res;
                const { processTaskButtons } = res;
                if( this.type == "ready" ) { // 判断是否是待办详情页面，以展示不同的按钮
                    this.processTaskButtons = processTaskButtons.map(v => {
                        const index = this.btnCodes.findIndex(code => code == v.buttonCode);
                        return {
                            ...v,
                            index: index
                        }
                    }).sort(function(a, b) { // 根据index进行按钮排序
                        return b.index < a.index ? 1 : -1
                    });
                } else {
                    this.processTaskButtons = this.othersBtns[this.type] || [];
                }
                if( this.type == 'reply' && this.row && this.row.status == 1 ) {
                    this.processTaskButtons.push({
                        buttonDesc: "回复沟通", buttonCode: "reply"
                    })
                }
                console.log(this.processTaskButtons);
            }
        },
        /**
         * @description: 选择用户的弹窗点击确认按钮事件
         * @param {*} checkedList 选择的用户数组
         * @param {*} paramsData 传给组件的一些参数，回传给父组件，例如区分不同按钮打开选择用户弹窗可以传按钮code
         */
        onGet({ checkedList, paramsData }) {
            console.log(paramsData, checkedList);
            const { processButtonCode, ...others } = paramsData || {};
            const isEmpty = !checkedList.length;
            let params = {
                ...others,
                positionCodes: !isEmpty && checkedList.map(v => v.positionCode),
                processButtonCode: processButtonCode
            }
            let code = processButtonCode;
            if(code === 'assigneeProcessButtonStrategy'){ // 转办
                if(isEmpty){
                    this.toastText = "请选择转办人";
                    this.isOpenedToast = true;
                    return;
                }
                params = {
                    ...params,
                    positionCode: checkedList[0].positionCode,
                    targetUserName: 'u:' + checkedList[0].userName
                };
            } else if(code === "countersignProcessButtonStrategy") { // 加签
                if (isEmpty) {
                    this.toastText = "请选择加签用户";
                    this.isOpenedToast = true;
                    return;
                }
            } else if (code === 'communicationProcessButtonStrategy') { // 发起沟通
                if (isEmpty) {
                    this.toastText = "请选择沟通人选";
                    this.isOpenedToast = true;
                    return;
                }
                this.isOpenedSend = false;
                this.isOpenedCommunica = true;
                this.communication = {
                    ...params,
                    ...this.communication,
                    positionCode: checkedList[0].positionCode,
                    targetUserName: checkedList[0].userName,
                };
                return;
            } else if (code === 'copySendProcessButtonStrategy') { // 抄送
                if (isEmpty) {
                    this.toastText = "请选择抄送人员";
                    this.isOpenedToast = true;
                    return;
                }
            } else if (code === 'delegate') { // 委派
                if(!this.weipai_task){
                    this.$message.warning("请选择任务!");
                    return;
                }
                if (isEmpty1) {
                this.$message.warning("请选择委派人!");
                return;
                }
                params = {
                ...params,
                positionCode: this.checkedList[0].positionCode,
                targetUserName: this.checkedList[0].userName,
                taskId: this.weipai_task.taskId

                }
                url = API.INSTANCE_DELEGATE;
            };
            this.callBackFn(null, params);
        },
        /**
         * @description: 按钮的点击事件
         * @param {*} code 按钮的code
         */
        buttonClick(code) {
            console.log("按钮的code",code)
            let remark = this.remark;
            const { processInstanceId, taskId } = this.row || {};
            const { canComplete } = this.processData || {};
            let url = "/crm-workflow/v1/process/task/handleTask";
            let params = {
                processInstanceId: processInstanceId,
                taskId: taskId,
                processButtonCode: code
            };
            switch (code) {
            case "approveProcessButtonStrategy": // 通过
                if(!canComplete) {
                    this.toastText = "当前节点有待确认的沟通，请先确认";
                    this.isOpenedToast = true;
                } else {
                    params = {
                        ...params,
                        content: remark,
                    };
                    this.modalTips = "确认审批通过？";
                    this.isOpenedTips = true;
                    this.tempParmas = params;
                }
                break;
            case "rejectProcessButtonStrategy": // 驳回

                if (!remark) {
                    this.toastText = "请填写驳回原因";
                    this.isOpenedToast = true;
                } else {
                    params = {
                        ...params,
                        content:remark,
                    };
                    this.modalTips = "确认驳回？";
                    this.isOpenedTips = true;
                    this.tempParmas = params;
                }
                break;
            case "assigneeProcessButtonStrategy": // 转办
            case "countersignProcessButtonStrategy": // 加签
            case "communicationProcessButtonStrategy": // 发起沟通
            case "copySendProcessButtonStrategy": // 抄送
                const objs = {
                    communicationProcessButtonStrategy: "选择沟通用户",
                    copySendProcessButtonStrategy: "选择抄送用户",
                    countersignProcessButtonStrategy: "选择加签用户",
                    assigneeProcessButtonStrategy: "选择转办用户"
                };
                this.modalConfig = {
                    title: objs[code],
                    params: params,
                    config: {
                        multiple: (code == "communicationProcessButtonStrategy"
                        || code == "assigneeProcessButtonStrategy") ? false : true
                    }
                };
                this.isOpenedSend = true;
                break;
            case "rollbackProcessButtonStrategy": // 回退
                this.getBackList();
                this.backFn();
                break;
            case "recoverProcessButtonStrategy": // 追回
                params._url = "/crm-workflow/v1/process/task/handleTaskRecover";
                this.modalTips = "是否确认追回流程？";
                this.isOpenedTips = true;
                this.tempParmas = params;
                break;
            case "retrieveProcessButtonStrategy": // 取回
                params = {
                    ...params,
                    _url: "/crm-workflow/v1/process/task/handleTaskRetrieve",
                    targetKey: taskId,
                };
                this.modalTips = "是否确认取回流程？";
                this.isOpenedTips = true;
                this.tempParmas = params;
                break;
            case "reply": // 沟通回复
                if (!remark) {
                    this.toastText = "请填写沟通回复内容";
                    this.isOpenedToast = true;
                } else {
                    params = {
                        ...params,
                        _type: "patch",
                        _url: "/crm-workflow/v1/processTaskCommunicate/completeCommunicate",
                        content: remark
                    };
                    this.callBackFn(null, params);
                }
                break;
            case "uploadProcessButtonStrategy": // 上传文件
                console.log(this.$refs.fileRef);
                this.$refs.fileRef.chooseFile();
                // this.isOpenedFile = true;
                break;
            }
            this.closeSheet(); // 关闭更多的弹窗
        },
        /**
         * @description: 按钮请求接口
         * @param {*} url 请求的url
         * @param {*} params 请求的参数
         * @return {*}
         */
        callBackFn(url, params) {
            const { _type, _url, ...others } = params || {};
            let requestType = _type || "post";
            url = url || _url || "/crm-workflow/v1/process/task/handleTask";
            request[requestType](url, others).then((res) => {
                if (res) {
                    this.toastText = "操作成功";
                    this.isOpenedToast = true;
                    Taro.navigateTo({
                        url: "/pages/index/index",
                    });
                }
                this.isOpenedTips = false;
                this.isOpenedSend = false;
            });
        },
        /**
         * @description: 上传文件改变事件
         * @param {*} files 文件信息
         */
        fileChange(files) {
            Taro.uploadFile({
                url: "/crm-venus/v1/venus/files/fileUpload/1",
                filePath: files && files.length && files[0].url,
                fileName: files && files.length && files[0].file.originalFileObj.name,
                name: "file",
                success: (res) => {
                    const { data } = JSON.parse(res.data) || {};
                    let _data = data || [];
                    _data = _data.map(v => {
                        return {
                            createTime: v.createTime,
                            fileCode: v.id,
                            createAccount: v.createAccount,
                            originalFileName: v.originalFileName,
                            prefix: v.prefix
                        }
                    })
                    const { processInstanceId, taskId, templateId } = this.row || {};
                    let params = {
                        processInstanceId: processInstanceId,
                        taskId: taskId,
                        templateId: templateId,
                        processButtonCode: "uploadProcessButtonStrategy",
                        processInstanceFiles: _data
                    }
                    this.files = [];
                    this.callBackFn(null, params)
                },
                fail: (res) => {
                    console.log(res);
                }
            })
        },
        /**
         * @description: 沟通弹窗的按钮事件
         * @param {*} close 为true是点击的关闭按钮
         */
        handleCom(close) {
            if( !close ) {
                console.log(this.communication);
                if(this.communication.communicationContent == "") {
                    this.toastText = "请填写沟通内容";
                    this.isOpenedToast = true;
                } else {
                    this.callBackFn(null, this.communication);
                    this.isOpenedCommunica = false;
                    this.communication = {
                        communicationContent: "",
                        needComplete: "003"
                    }
                }
            } else {
                this.isOpenedCommunica = false;
                this.communication = {
                    communicationContent: "",
                    needComplete: "003"
                }
            }
        },
        /**
         * @description: 表单最后的文本域的失去焦点事件
         * @param {*} val 当前文本域的值
         */
        textChange(val) {
            this.remark = val;
        },
        /**
         * @description: 发起沟通的文本域的失去焦点事件
         * @param {*} val 当前文本域的值
         */
        areaChange(val) {
            this.communication.communicationContent = val;
        },
        /**
         * @description: 获取可回退节点
         */
        getBackList() {
            const { processInstanceId } = this.row || {};
            request
            .get("/crm-workflow/v1/process/processBackableNode/findBackableNodesByProcessInstanceId", {
                processInstanceId: processInstanceId
            })
            .then((res) => {
                this.lcList = res;
            });
        },
        /**
         * @description: 打开回退弹窗
         */
        backFn() {
            this.isOpened = true;
        },
        /**
         * @description: 打开更多按钮的弹窗事件
         */
        moreFn() {
            this.isOpenedMore = true;
        },
        /**
         * @description: 关闭更多按钮的弹窗事件
         */
        closeSheet() {
            this.isOpenedMore = false;
        },
        /**
         * @description: 选择用户弹窗点击关闭事件
         */
        isOpenedSendFn() {
            this.isOpenedSend = false;
        },
        /**
         * @description: 回退弹窗按钮点击事件
         */
        isOpenedFn(iSubmit) {
            if(iSubmit) {
                if(this.backNode == null) {
                    this.toastText = "请选择回退节点";
                    this.isOpenedToast = true;
                    return;
                } else {
                    const { processInstanceId, taskId } = this.row || {};
                    let params = {
                        processInstanceId: processInstanceId,
                        targetKey: this.backNode.taskId,
                        taskId: taskId,
                        processButtonCode: "rollbackProcessButtonStrategy",
                        content: ""
                    };
                    this.callBackFn(null, params);
                    this.isOpened = false;
                }
            } else {
                this.isOpened = false;
            }
        },
        /**
         * @description: tab栏的点击事件
         * @param {*} value 当前点击的tab栏的index
         */
        handleClick(value) {
            this.current1 = value;
            console.log('索引',value)
            if(value == 3 && this.diagramXML == "" && this.processHistorics == null) {
                this.getProcessMap();
            }
            let remark = this.$refs.oneTable.remark ||this.$refs.twoTable.remark || this.$refs.threeTable.remark || this.remark;
            this.$refs.oneTable.remark =  remark;
            this.$refs.twoTable.remark =  remark;
            this.$refs.threeTable.remark =  remark;
            this.remark =  remark;
        },
        async getProcessMap() {
            let parmas = {
                processInstanceId: this.row.processInstanceId
            };
            const res1 = await request.get("/crm-workflow/v1/process/processTemplateXml/findByProcessInstanceId", parmas);
            if (res1) {
                const { processDesc, processHistorics } = res1 || {};
                this.diagramXML = processDesc;
                this.processHistorics = processHistorics;
            }
        },
        /**
         * @description: 回退节点点击事件
         * @param {*} node 节点数据
         */
        avtiveFn(node) {
            this.backNode = node;
        },
    },
};
</script>
