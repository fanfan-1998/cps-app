<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-10-15 17:48:27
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
        class="form-cell"
        @click="isOpened = true"
      >
        <VFormSelectItem
          required
          title="出差人员"
          :value="formValue.userName"
        />
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.beginTime"
          @change="(val) => onDateChange('beginTime', val)"
        >
          <VFormSelectItem
            required
            title="出差开始时间"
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
            title="出差结束时间"
            :value="formValue.endTime"
          />
        </picker>
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          出差地点：
        </p>
        <at-textarea
          :value="formValue.travelAddress"
          :count="false"
          placeholder="请输入出差地点"
          :on-change="(val) => onChange('travelAddress', val)"
        />
      </div>
      <div class="form-cell">
        <p class="form-cell-title">
          出差目的：
        </p>
        <at-textarea
          :value="formValue.travelObjective"
          :count="false"
          placeholder="请输入出差目的"
          :on-change="(val) => onChange('travelObjective', val)"
        />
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
      business-code="CRM20201230000000277"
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
import {mapState} from 'vuex';
import SelectModal from "@/components/v-select-modal";
import VFormSelectItem from '@/components/v-form-select-item';
export default {
  components: {
    AtMessage,
    SelectModal,
    VFormSelectItem,
    NewApproval
  },
  data() {
    return {
      isOpened:false,
      isShow:false,
      formValue: {
        beginTime: "",
        competenceCode: "CRM20201230000000277",
        endTime: "",
        userName:'',
        travelAddress:'',
        travelObjective:'',
        travelUserList:[],
      },
      modalConfig: {
        title: "请选择申请人",
        config: {
          multiple: false, // 列表是否可以选择数据
          rowClick: true, // 是否行点击选中
        },
      },
      tempData:[]
    };
  },
  computed: {
    ...mapState([
      'userInfo'
    ]),
  },
  methods: {
    /**
     * 获取流程数据
     */
     getApproval(v){
      request
          .post(form.CHU_CHAI, {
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
        this.formValue.userName &&
        this.formValue.beginTime &&
        this.formValue.endTime &&
        this.formValue.travelAddress&&
        this.formValue.travelObjective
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
      this.checkDate();
    },
    /**
     * @description:
     * @return {Boolean} 是否验证成功
     */
    checkDate() {
      const { beginTime, endTime } = this.formValue || {};
      if(beginTime != "" && endTime != "") {
        const start= this.toTimeStamp(beginTime);
        const end = this.toTimeStamp(endTime);
        if(end >= start) {
          return true
        } else {
          Taro.atMessage({
            message: "结束时间需大于等于开始时间！",
            type: "error",
          });
          return false;
        }
      }
      return false;
    },
    toTimeStamp(dateString){
      return new Date(dateString) - 0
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
        this.tempData = val.checkedList;
        this.formValue.userName = userInfo.userName;
        this.formValue.travelUserList = [{
          userName:userInfo.userName
        }]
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
