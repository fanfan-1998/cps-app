<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2023-05-24 14:12:14
 * @LastEditors: yangzhang
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <AtDrawer
    :show="show"
    mask
    right
    :on-close="onClose"
    class="self-drawer"
  >
    <div class="process-approval-wrap">
      <!-- 申请人信息 -->
      <div class="process-approval-content">
        <div class="form-cell">
          <at-input
            name="userName"
            title="申请人"
            type="text"
            disabled
            required
            :value="formValue.userName"
            placeholder=""
            :on-change="(val) => onChange('userName', val)"
          />
        </div>

        <div class="form-cell">
          <picker
            mode="selector"
            :range="approvalList"
            range-key="processName"
            :value="formValue.processName"
            @change="
              (val) =>
                onRangeChange(val)
            "
          >
            <VFormSelectItem
              required
              title="流程名称"
              :value="approvaIndex >= 0 ? approvalList[approvaIndex].processName : ''"
            />
          </picker>
        </div>
        <div class="form-cell">
          <at-input
            :value="formValue.processTitle"
            :on-change="(val) => onChange('processTitle', val)"
            name="processTitle"
            title="主题"
            type="text"
            required
            placeholder="请输入主题"
          />
        </div>
        <div class="form-cell">
          <p class="form-cell-title">
            详情
          </p>
          <at-textarea
            :value="formValue.remark"
            :count="false"
            placeholder="请输入"
            :on-change="(val) => onChange('remark', val)"
          />
        </div>
        <div class="form-cell">
          <p class="form-cell-title">
            附件：
          </p>
          <div>
            <upload-image
              :max-count="10"
              :props-file-list="formValue.filesCodes"
              @getFileList="onFileChange"
            >
              <div class="add-files-btn">
                <div />
                <div />
              </div>
            </upload-image>
          </div>
        </div>
        <div class="form-cell">
          <p class="form-cell-title">
            流程图
          </p>
          <FlowChart
            :diagram-x-m-l="diagramXML"
            :processTemplateNodes="processTemplateNodes"
            @add-approve="addApprove"
            @end="addCopy"
          />
        </div>
      </div>
      <div class="self-drawer-buttons">
        <AtButton
          :loading="loading"
          size="small"
          :on-click="closeDrawer"
        >
          关闭
        </AtButton>
        <AtButton
          :loading="loading"
          size="small"
          type="primary"
          :on-click="submit"
        >
          确定
        </AtButton>
      </div>
      <AtMessage />
      <select-modal
        :data="tempData"
        :modal-config="modalConfig"
        :is-opened="isOpened"
        :is-modal="false"
        @onClose="isOpenedFn"
        @onGet="onGet"
      />
    </div>
  </AtDrawer>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { form } from "@/api";

import "./index.scss";
import { Picker } from '@tarojs/components'
// import approvalSubmit from "@/components/approval/index.js";
import UploadImage from "@/components/v-upload-image/index";
// import { mapState } from "vuex";
import { AtMessage,AtInput,AtDrawer,AtButton} from "taro-ui-vue";
import VFormSelectItem from '@/components/v-form-select-item';
import { cloneDeep } from "lodash";
import FlowChart from "./flow-chart/index";
import SelectModal from "@/components/v-select-modal";

const expression = (express, data,processTheme) => {

 if (!express) {
   console.warn("表达式解析：未指定表达式");
   return "";
 }

 /* eslint-disable */
 /**
  * 匹配express中是否包含${} 没有直接返回
  */
 if (!/\$\{(.+?)\}/g.test(express)) {
   return express;
 }

 //主题中文数组
 let processThemArr = [];
 const processThemeStr = processTheme;
 processThemeStr.replace(/\$\{(.+?)\}/g, function(){
   const name = arguments[1];
   processThemArr.push(name);
   return name
 })

 //主题code数组
 let processThemJsonArr = [];

 //使用replace 匹配
 /* eslint-disable */
 let result = express.replace(/\$\{(.+?)\}/g, function() {
   const b = arguments[1];
   const index = arguments[2];
   processThemJsonArr.push({
     value:b,
     index
   })
   let realValue = "";
   try {
     //记录解析的表达式
     if (data && data.hasOwnProperty(b)) {
       realValue = data[b] || "";
     } else {
       //找到对应的json字符串
       const _index = processThemJsonArr.findIndex(elem => elem.value === b && elem.index === index);

       realValue = processThemArr[_index];
     }
   } catch (err) {
     realValue = "";
   }
   if (realValue === "" || typeof realValue === "undefined") {
     realValue = "";
   }
   return realValue;
 });

 return typeof result === undefined ? "" : result;
};
export default {
  components: {
    UploadImage,
    VFormSelectItem,
    Picker,
    AtMessage,
    AtDrawer,
    AtInput,
    FlowChart,
    AtButton,
    SelectModal,
  },
  props:{
    formData:{
      type:Object,
      default:()=>{}
    },//表单数据
    show:{
      type:Boolean,
      default:() => false,
    },//弹框
    businessCode:String, // 菜单编码
  },
  data() {
    return {
      diagramXML:"",
      processTemplateNodes:[],
      approvalList:[],//流程名称
      approvaIndex: undefined,
      loading: false, // 加载状态
      formValue: {
        remark:"",//备注
        processKey:"",//流程KEY
        processTitle:"",//主题
        filesCodes:[],//附件
        userName:this.$store.state.userInfo.userName,//申请人
      },
      tempData: [],
      isOpened: false,
      modalConfig: {
        title: "请选择",
        config: {
          rowClick: true, // 是否行点击选中
          multiple: true, // 列表是否可以选择数据
        },
      },
      data:{ //选择的审批人以及抄送人数据
        taskAssignees: {},//审批人
        copyConfigs:{},//抄送人
      },
      task:null,
      node:null,
    };
  },
  // computed: {
  //   ...mapState(["userInfo"])
  // },
  mounted() {
    this.findApproval();
    // this.formValue.userName=this.userInfo.userName;
  },
  methods: {
    closeDrawer(){
      this.$emit('onClose');

      //关闭时手动清空所有数据
      this.formValue={
        ...this.formValue,
        remark:"",//备注
        processKey:"",//流程KEY
        processTitle:"",//主题
        filesCodes:[],//附件
        // userName:"",//申请人
      }
      this.approvaIndex=undefined;
      this.diagramXML = ""
    },
    onClose(){
      this.show=false;
    },
    /**
     * 普通字段改变回调
     */
     onChange(field, val) {
      this.formValue[field] = val;
    },
    //选择流程名称
    onRangeChange({detail}){
      //流程更换清除审批人以及抄送人数据
      if(this.approvaIndex !== detail.value){
        this.data = {
          taskAssignees: {},//审批人
          copyConfigs:{},//抄送人
        }
      }
      this.approvaIndex = detail.value;
      this.getProcessMap(detail.value);
      console.log(this.approvalList)
      this.formValue.processKey = this.approvalList[detail.value].processKey
    },
    // 获取流程名称
    async findApproval(){
      let parmas = {
          effectiveScope: "MOBILE",
          businessCode:this.businessCode,//菜单编码
        };
        const res = await request.get(form.FIND_APPROVAL, parmas);
        if(res&&res.length){
          this.approvalList = res || [];
        }
    },
    /** 获取流程详情 */
    getProcessDetail(id) {
      return request.get(`${form.FIND_FLOWAPPROVAL}/${id}`).then((res) => {
        if (res) {
          return res;
        }
        return null
      })
    },
    /**
     * 获取流程审批人
     */
    // getProcessTracing(id){
    //   return request.get(`/crm-workflow/v1/processTracingStrategy/findProcessTracingByTemplateId`,{
    //     processTemplateId:id,
    //   }).then((res) => {
    //     if (res.success) {
    //       return res.result;

    //     }
    //     return null
    //   })
    // },
    // 获取流程节点
    async getProcessMap(index) {
        let id = this.approvalList[index].id;
        const [templete] = await Promise.all([this.getProcessDetail(id)]);
        if(templete) {
          this.diagramXML =  templete.processTemplateXmlVo.processDesc;
          this.processTemplateNodes = templete.processTemplateNodes;
          let title = templete.processTemplateBusinessVo.processThemeJson;
          let processTheme = templete.processTemplateBusinessVo.processTheme;
          if(title) {
            // const { formData } = this.formData;  //例:orderType:"standard"   processThemeJson: "${customers}${orderType}" //
            this.formValue.processTitle = expression(title,this.formData,processTheme)
          }
        }
    },
        //弹框关闭
    isOpenedFn(){
      this.isOpened = false
    },
    submit(){
      if(!this.formValue.processTitle){
        return Taro.atMessage({
          message: "请填写主题名称",
          type: "error",
        });
      }
      if(!this.formValue.processKey){
        return Taro.atMessage({
          message: "请选择流程名称",
          type: "error",
        });
      }
      console.log('次元',this.formValue);

      const processBusiness = {
        ...this.formValue,
        ...cloneDeep(this.data)
      };

      //处理自选审批人数据，userName前面加上u:
      if(processBusiness.taskAssignees && Object.keys(processBusiness.taskAssignees).length){
            const keys = Object.keys(processBusiness.taskAssignees);
            keys.forEach(key => {
              processBusiness.taskAssignees[key] = processBusiness.taskAssignees[key].map(elem => ({
                  ...elem,
                  userName:`u:${elem.userName}`
              }))
            })
        }
      //处理抄送人数据，userName前面加上u:
      if(processBusiness.copyConfigs && Object.keys(processBusiness.copyConfigs).length){
          const keys = Object.keys(processBusiness.copyConfigs);
          keys.forEach(key => {
            processBusiness.copyConfigs[key] = processBusiness.copyConfigs[key].map(elem => ({
                ...elem,
                userName:`u:${elem.userName}`
            }))
          })
      }

      //获取流程节点中的用户任务节点
      const userTaskNodes = this.processTemplateNodes.filter(elem => elem.code === 'UserTaskProcessNode');

      //获取用户节点中的自选审批人节点
      const signOptionalNodes = userTaskNodes.filter(elem =>elem.attributes.userTask.signOptional);


      if(signOptionalNodes.length){
          //自选审批人数据
          const taskAssignees = processBusiness.taskAssignees || {};

          //循环判断提交的数据中是否有自选审批人数据
          for (let i = 0; i < signOptionalNodes.length; i++) {
            const {processTaskId,processTaskName} = signOptionalNodes[i];
            const nodeAssignees = taskAssignees[processTaskId] || [];
            if(!nodeAssignees.length){
                return Taro.atMessage({
                  type:'error',
                  message:`${processTaskName?processTaskName:`第${i+1}个用户`}节点没有选择审批人`
                });

            }
          }

      }

      console.log(processBusiness);

      this.$emit("onSubmit",processBusiness)
    },
    /**
     * 图片上传回调
     */
     onFileChange({ fileList }) {
      this.formValue.filesCodes = fileList.map((v)=> {
        let {id,...other} = v;
        return other
      });
    },
    /**
     * 添加审批人
     * @param {object} task 流程节点数据
     * @param {object} node 流程图元素数据
     */
    addApprove(task,node){
        this.task = task;
        this.node = node;

        if(this.data.taskAssignees && this.data.taskAssignees[this.task.processTaskId]) {
          this.tempData = this.data.taskAssignees[this.task.processTaskId];
        }else {
          this.tempData = [];
        }
        this.modalConfig.title = "请选择审批人";
        this.isOpened = true;
    },
    /**
     * 添加抄送人
     * @param {object} task 流程节点数据
     * @param {object} node 流程图元素数据
     */
    addCopy(task,node){
      this.task = task;
      this.node = node;

      if(this.data.copyConfigs && this.data.copyConfigs[this.task.processTaskId]) {
        this.tempData = this.data.copyConfigs[this.task.processTaskId];
      }else {
        this.tempData = [];
      }
      this.modalConfig.title = "请选择抄送人";
      this.isOpened = true;
    },
    /**
     * 选人弹框
     * @param val Object
     */
     onGet(val) {
      if (val.checkedList.length) {
        // console.log(`val.checkedList =>`,val.checkedList);

        const list =  val.checkedList.map(elem => ({
          userCode:elem.userCode,
          userName:elem.userName,
          positionCode:elem.positionCode,
          positionName:elem.positionName,
        }))
        if(this.node.type === "bpmn:EndEvent") {
          this.data.copyConfigs[this.task.processTaskId] = list;
        }else {
          this.data.taskAssignees[this.task.processTaskId] = list;
        }
        this.isOpened = false
      } else {
        Taro.atMessage({
          message: this.modalConfig.title,
          type: "error",
        });
      }
    },
    //弹框关闭
    isOpenedFn() {
      this.isOpened = false;
    },
  },
};
</script>
