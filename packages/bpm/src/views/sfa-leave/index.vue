<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-10-15 17:48:39
 * @LastEditors: kasuie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <div class="sfa-leave-wrap">
    <!-- 申请人信息 -->
    <div class="sfa-leave-content">
      <div class="form-title">
        申请信息
      </div>
      <div
        class="form-cell "
        @click="isOpened = true"
      >
        <VFormSelectItem
          required
          title="请假人"
          :value="formValue.userName"
        />
      </div>

      <div class="form-cell">
        <at-input
          name="posName"
          title="请假人职位"
          type="text"
          disabled
          required
          :value="formValue.posName"
          placeholder="选择请假人后自动填入"
        />
      </div>
      <div class="form-cell">
        <picker
          mode="selector"
          :range="leaveList"
          range-key="dictValue"
          :value="leaveTypeIndex"
          @change="
            (val) =>
              onRangeChange('leaveType', val, 'leaveList', 'leaveTypeIndex')
          "
        >
          <VFormSelectItem
            required
            title="请假类型"
            :value="leaveTypeIndex >= 0 ? leaveList[leaveTypeIndex].dictValue : ''"
          />
        </picker>
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.beginTime"
          @change="(val) => onDateChange('beginTime', val)"
        >
          <VFormSelectItem
            required
            title="开始时间"
            :value="formValue.beginTime"
          />
        </picker>
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.endTime"
          @change="(val) => onDateChange('endTime', val)"
        >
          <VFormSelectItem
            required
            title="结束时间"
            :value="formValue.endTime"
          />
        </picker>
      </div>
      <p
        v-show="formValue.beginTime != null 
          && formValue.endTime != null
          && formValue.userName != ''" 
        class="form-cell picker-item-sel"
      >
        <span class="form-cell-title">{{ formValue.beginTime }}</span>
        <picker
          mode="selector"
          :range="exArr"
          :value="formValue.startTimeEx"
          @change="exChange($event, 1)"
        >
          {{ exArr[formValue.startTimeEx] }}<AtIcon
            value="chevron-down"
            size="30"
            color="#9F9F9F"
          />
        </picker>
      </p>
      <p
        v-show="formValue.beginTime != null 
          && formValue.endTime != null 
          && formValue.userName != ''
          && formValue.beginTime != formValue.endTime" 
        class="form-cell picker-item-sel"
      >
        <span class="form-cell-title">{{ formValue.endTime }}</span>
        <picker
          mode="selector"
          :range="exArr"
          :value="formValue.endTimeEx"
          @change="exChange($event, 2)"
        >
          {{ exArr[formValue.endTimeEx] }}<AtIcon
            value="chevron-down"
            size="30"
            color="#9F9F9F"
          />
        </picker>
      </p>
      <div class="form-cell">
        <at-input
          title="申请时长(天)"
          type="number"
          required
          disabled
          :value="formValue.leaveDuration"
          :on-change="(val) => onChange('leaveDuration', val)"
        />
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          请假理由：
        </p>
        <at-textarea
          :value="formValue.leaveReason"
          :count="false"
          placeholder="请输入请假理由"
          :on-change="(val) => onChange('leaveReason', val)"
        />
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          附件：
        </p>
        <div>
          <upload-image
            :max-count="10"
            :props-file-list="formValue.attachmentList"
            @getFileList="onFileChange"
          >
            <div class="add-files-btn">
              <div />
              <div />
            </div>
          </upload-image>
        </div>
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
    <AtMessage />
    <select-modal
      :data="tempData"
      :modal-config="modalConfig"
      :is-opened="isOpened"
      :is-modal="false"
      @onClose="isOpenedFn"
      @onGet="onGet"
    />
    <NewApproval
      :show="isShow"
      :form-data="formValue"
      business-code="CRM20201128000000132"
      @onClose="eventClose"
      @onSubmit="getApproval"
    />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { form } from "@/api";
import { AtMessage, AtIcon} from "taro-ui-vue";
import "./index.scss";
import { Picker } from '@tarojs/components'
import NewApproval from "@/components/new-approval/index";
import UploadImage from "@/components/v-upload-image/index";
import { mapState } from "vuex";
import SelectModal from "@/components/v-select-modal";
import VFormSelectItem from '@/components/v-form-select-item';
import { isNumber } from "lodash";
export default {
  components: {
    AtMessage,
    SelectModal,
    UploadImage,
    VFormSelectItem,
    Picker,
    AtIcon,
    NewApproval
  },
  data() {
    return {
      tempData: [],
      isOpened: false,
      leaveList: [],
      leaveTypeIndex: undefined,
      isShow:false,
      formValue: {
        beginTime: null,
        endTimeEx: 0,
        startTimeEx: 0,
        competenceCode: "CRM20201128000000132",
        endTime: null,
        leaveDuration: "",
        leaveReason: "",
        leaveType: "",
        orgCode: "",
        orgName: "",
        posCode: "",
        posName: "",
        realName: "",
        userName: "",
        timeInfoList: [
          {
            timeStr: "",
            timeType: "1",
          },
          {
            timeStr: "",
            timeType: "1",
          },
        ],
        attachmentList: [],
      },
      exArr: ['全天', '上午', '下午'],
      exArrMap: ['1', '2', '3'],
      modalConfig: {
        title: "请选择请假人",
        config: {
          rowClick: true, // 是否行点击选中
          multiple: false, // 列表是否可以选择数据
        },
      },
    };
  },
  computed: {
    ...mapState(["userInfo"]),
    //获取请假类型名称
    leaveTypeName() {
      const obj = this.leaveList.find(
        (elem) => elem.dictCode === this.formValue.leaveType
      );
      return obj ? obj.dictValue : "";
    },
  },
  mounted() {
    this.getLeaveList();
  },
  methods: {
    /**
     * 获取流程数据 
     */
    getApproval(v){
      request
      .post(form.QING_JIA, {
        ...this.formValue,
        timeInfoList: this.formValue.beginTime == this.formValue.endTime 
        ? [this.formValue.timeInfoList[0]]
        : this.formValue.timeInfoList,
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
        this.formValue.beginTime &&
        this.formValue.endTime &&
        this.formValue.leaveDuration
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
     * 获取请假类型数据字典
     */
    getLeaveList() {
      request
        .get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", {
          dictTypeCode: "leave_type",
          pageSize: 20,
        })
        .then((res) => {
          this.leaveList = res;
        });
    },
    /**
    * @description: 开始结束日期时间段的变化事件
    * @param {*} detail 获取得到的事件参数
    * @param {*} type type为1为开始日期时间段变化，type为2是结束日期时间段变化
    */      
    exChange({ detail }, type) {
        if(type == 1){
            this.formValue.startTimeEx = detail.value;
            this.formValue.timeInfoList[0].timeType = this.exArrMap[detail.value];
        }else if(type == 2){
            this.formValue.endTimeEx = detail.value;
            this.formValue.timeInfoList[1].timeType = this.exArrMap[detail.value];
        }
        this.getApplyDay();
        // this.formValue.leaveDuration = this.dayChange();
    },
      /**
       * @description: 计算天数的事件
       */      
    dayChange() {
        const start_timeStamp = this.toTimeStamp(this.formValue.beginTime);
        const end_timeStamp = this.toTimeStamp(this.formValue.endTime);
        let day = (end_timeStamp - start_timeStamp)/(24*60*60*1000);
        if (this.formValue.startTimeEx == 0 && this.formValue.endTimeEx == 0){
            ++day;
        } else if(this.formValue.startTimeEx == 0 || this.formValue.endTimeEx == 0){
            day = day + 0.5;
        }
        return day;
    },
    toTimeStamp(dateString){
      return new Date(dateString) - 0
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
    onDateChange(field, val) {
      const value = val.detail.value;
      this.formValue[field] = value;
      this.getApplyDay();
      if (field === "beginTime") {
        this.formValue.timeInfoList[0].timeStr = value;
      } else {
        this.formValue.timeInfoList[1].timeStr = value;
      }
    },
    getApplyDay() {
      if(this.formValue.beginTime && this.formValue.endTime) {
        if(this.formValue.userName == "") {
          return Taro.atMessage({
            message: "请选择请假人",
            type: "error",
          });
        }
        request.post("/crm-sfa/v1/sfa/leave/countApplyDays", {
          ...this.formValue,
          timeInfoList: this.formValue.beginTime == this.formValue.endTime 
          ? [this.formValue.timeInfoList[0]]
          : this.formValue.timeInfoList
        })
        .then(res => {
          if(isNumber(res)) {
            this.formValue.leaveDuration = res;
          }else {
            this.formValue.leaveDuration = "";
          }
        })
      }
    },
    /**
     * range类型picker选择回调
     */
    onRangeChange(field, val, optionsField, valueField) {
      this[valueField] = val.detail.value;
      this.formValue[field] = this[optionsField][val.detail.value].dictCode;
    },
    /**
     * 图片上传回调
     */
    onFileChange({ fileList }) {
      this.formValue.attachmentList = fileList && fileList.map(v => {
        return {
          originalFileName: v.originalFileName,
          url: v.url,
          fileCode: v.fileCode,
          sourceId: ""
        }
      });
    },
    //弹框关闭
    isOpenedFn() {
      this.isOpened = false;
    },
    /**
     * 抄送人弹框
     * @param val Object
     */
    onGet(val) {
      if (val.checkedList.length) {
        const userInfo = val.checkedList[0];
        this.tempData = val.checkedList;
        this.formValue.userName = userInfo.userName;
        this.formValue.realName = userInfo.fullName;
        this.formValue.orgCode = userInfo.orgCode;
        this.formValue.orgName = userInfo.orgName;
        this.formValue.posCode = userInfo.positionCode;
        this.formValue.posName = userInfo.positionName;
        this.isOpened = false;
      } else {
        Taro.atMessage({
          message: "请选择申请人！",
          type: "error",
        });
      }
    },
  },
};
</script>
