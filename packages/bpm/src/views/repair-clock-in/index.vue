<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-10-15 14:49:04
 * @LastEditors: FengJie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <div class="sfa-leave-wrap">
    <!-- 申请人信息 -->
    <div class="sfa-leave-content">
      <div class="form-title">
        申请人信息
      </div>
      <div class="form-cell">
        <at-input
          title="申请人"
          type="text"
          required
          :value="defaultData.userName"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="所在组织"
          type="text"
          required
          :value="defaultData.orgName"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="职位"
          type="text"
          required
          :value="defaultData.positionName"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="申请时间"
          type="text"
          required
          :value="defaultData.applyDate"
        />
      </div>
    </div>
    <!-- 申请信息 -->
    <div class="sfa-leave-content">
      <div class="form-title">
        申请信息
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.time"
          @change="(val) => onDateChange('time', val)"
        >
          <VFormSelectItem
            required
            title="补打卡日期"
            :value="formValue.time"
          />
        </picker>
      </div>
      <div
        class="form-cell"
        :style="formValue.time?'display:block':'display:none'"
      >
        <picker
          mode="selector"
          :range="leaveList"
          range-key="text"
          :value="leaveTypeIndex"
          @change="(val) => onRangeChange('leaveType', val,'leaveList','leaveTypeIndex')"
        >
          <VFormSelectItem
            required
            title="补打卡类型"
            :value="leaveTypeIndex >= 0? leaveList[leaveTypeIndex].text :''"
          />
        </picker>
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          未打卡说明：
        </p>
        <at-textarea
          :value="formValue.applyReason"
          :count="false"
          placeholder="请填写未打卡说明"
          :on-change="(val) => onChange('applyReason', val)"
        />
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          资料上传：
        </p>
        <div>
          <upload-image
            :max-count="10"
            :props-file-list="formValue.pictureList"
            @getFileList="onFileChange"
          >
            <div class="add-files-btn">
              <div />
              <div />
            </div>
          </upload-image>
        </div>
      </div>

      <div class="submit-btn">
        <at-button
          circle
          type="primary"
          :on-click="submit"
        >
          提交
        </at-button>
      </div>
    </div>
    <AtMessage />
    <select-modal
      :modal-config="modalConfig"
      :is-opened="isOpened"
      :is-modal="false"
      @onClose="isOpenedFn"
      @onGet="onGet"
    />
    <NewApproval
      :show="isShow"
      :form-data="formValue"
      business-code="CRM20210312000001402"
      @onClose="eventClose"
      @onSubmit="getApproval"
    />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { form } from "@/api";
import { AtMessage } from "taro-ui-vue";
import "./index.scss";
import NewApproval from "@/components/new-approval/index";
import UploadImage from "@/components/v-upload-image/index";
import SelectModal from "@/components/v-select-modal"
import VFormSelectItem from '@/components/v-form-select-item';
export default {
  components: {
    AtMessage,
    SelectModal,
    UploadImage,
    VFormSelectItem,
    NewApproval
  },
  data() {
    return {
      isOpened:false,
      files: [],
      leaveList:[],
      leaveTypeIndex:undefined,
      isShow:false,
      defaultData:{
        userName:'',
        orgName:'',
        positionName:'',
        applyDate:'',
      },
      formValue: {
        time:'',
        applyReason:'',
        competenceCode: "CRM20210312000001402",
        pictureList:[],
        recordIds:[]
      },
      modalConfig: {
        title: "请选择申请人",
        config: {
          multiple: false, // 列表是否可以选择数据
          rowClick: true, // 是否行点击选中
        },
      },
      // 打卡考勤类型
      workSignTypeName: {
        'ON_WORK': '上班签到',
        'OFF_WORK': '下班签退',
        'FREE': '自由打卡'
      },
    };
  },
  mounted() {
    this.getUserInfo();
    this.getCurrentDate()
  },
  methods: {
    /**
     * 获取流程数据 
     */
     getApproval(v){
      request
      .post(form.REPAIR_CLOCK_IN_ADD, {
        ...this.formValue,
        processBusiness:{...v},
      })
      .then((res) => {
        if (res) {
          Taro.atMessage({
            message: "操作成功！",
            type: "success",
          });
          Taro.redirectTo({
            url: `pages/index/index`,
          });
        }
      });
    },
    /**
     * 流程关闭事件
     */
    eventClose(){
      this.isShow= false;
    },
    /**
     * 提交事件
     */
    submit() {
      if (
        this.formValue.time &&
        this.formValue.recordIds.length
      ) {
        this.isShow=true;
      } else {
        return Taro.atMessage({
          message: "请填写表单数据！",
          type: "error",
        });
      }
    },
    /**
     * 获取当前时间
    */
   getCurrentDate(){
    let now = new Date();
    let year = now.getFullYear(); //得到年份
    let month = now.getMonth()+1;//得到月份
    let date = now.getDate();//得到日期
    let hour= now.getHours();//得到小时数
    let minute= now.getMinutes();//得到分钟数
    let second= now.getSeconds();//得到秒数
    this.defaultData.applyDate = `${year}-${month}-${date} ${hour}:${minute>9?'':'0'}${minute}:${second>9?'':'0'}${second}`
   },
    /**
     * 获取补打卡类型
     */
    getLeaveList() {
     const params = {
      beginTime: this.formValue.beginTime,
      endTime: this.formValue.endTime,
     }

     request.get(form.REPAIR_CLOCK_IN_TYPE,params)
        .then((res) => {
          if(res&&res.length){
            let typeList = res.filter(v=> v.clockStatus === 'none').map(v => {
              let clockTypeName = this.workSignTypeName[(v.clockType || '').toUpperCase()];
              return {
                ...v,
                text: v.ruleClockTime ? `${clockTypeName}(${v.ruleClockTime})` : clockTypeName,
              }
            })
            this.leaveList = typeList;
          }
        });
    },
    /**
     * 获取客户信息
    */
   getUserInfo(){
     let userInfo = Taro.getStorageSync('userInfo')
     this.defaultData.userName = userInfo.userName
     this.defaultData.orgName = userInfo.orgName
     this.defaultData.positionName = userInfo.positionName
   },
    /**
     * 普通字段改变回调
     */
    onChange(field, val) {
      this.formValue[field] = val;
    },
    /**
     * 时间选择器回调
     */
     onDateChange(field, val){
      const value = val.detail.value;
      this.formValue[field] = value;
      if (field === "time") {
        this.formValue.beginTime = value;
        this.formValue.endTime = value;
        this.getLeaveList()
      }

    },
    /**
     * range类型picker选择回调
     */
    onRangeChange(field, val,optionsField,valueField){
      this[valueField] = val.detail.value;
      this.formValue.recordIds =  [this.leaveList[val.detail.value].id]
    },
    /**
     * 图片上传回调
     */
    onFileChange({ fileList }) {
      this.formValue.pictureList = fileList && fileList.map(v => {
        return {
          originalFileName: v.originalFileName,
          url: v.url,
          fileCode: v.fileCode,
          sourceId: ""
        }
      });
      console.log('this.formValue.pictureList----->',this.formValue.pictureList);
    },
    //弹框关闭
    isOpenedFn(){
      this.isOpened = false
    },
    /**
      * 抄送人弹框
      * @param val Object
    */
    onGet(val){
      if(val.checkedList.length){
        const userInfo = val.checkedList[0];
        this.formValue.userName = userInfo.userName;
        this.formValue.realName = userInfo.fullName;
        this.formValue.orgCode = userInfo.orgCode;
        this.formValue.orgName = userInfo.orgName;
        this.formValue.posCode = userInfo.positionCode;
        this.formValue.posName = userInfo.positionName;
        this.isOpened = false
      }else{
        Taro.atMessage({
          message: '请选择申请人！',
          type:'error'
        })
      }
    },
  },
};
</script>
