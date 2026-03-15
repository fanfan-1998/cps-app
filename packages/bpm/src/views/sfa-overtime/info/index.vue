<!--
 * @Author: kasuie
 * @Date: 2022-10-09 09:35:02
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-15 18:40:23
 * @Description: 
-->
<template>
    <div class="overtime-approval-info">
      <!-- 申请人信息 -->
      <!-- <div class="v-approval-item">
        <p>申请人信息</p>
        <div class="v-approval-content">
            <p><span>申请人：</span>{{ formInfo && formInfo.userRealName }}</p>
            <p><span>所在组织：</span>{{ formInfo && formInfo.orgName }}</p>
            <p><span>职位：</span>{{ formInfo && formInfo.positionName }}</p>
            <p><span>申请时间：</span>{{ formInfo && formInfo.applyDate }}</p>
        </div>
      </div>
      <div class="v-approval-item">
        <p>申请信息</p>
        <div class="v-approval-content">
            <p><span>开始日期：</span>
                {{ formInfo && formInfo.beginTime }}
            </p>
            <p><span>结束日期：</span>
                {{ formInfo && formInfo.endTime }}
            </p>
            <p v-show="formValue.beginTime != null && formValue.endTime != null">
                <span>{{ formValue.beginTime }}</span>
                {{ exArr[formValue.startTimeEx] }}<AtIcon value='chevron-down' size='30' color='#9F9F9F'></AtIcon>
            </p>
            <p v-show="formValue.beginTime != null && formValue.endTime != null">
                <span>{{  formValue.endTime }}</span>
                {{ exArr[formValue.endTimeEx] }}<AtIcon value='chevron-down' size='30' color='#9F9F9F'></AtIcon>
            </p>
            <p></p>
            <p><span>申请时长（天）：</span>{{ formInfo && formInfo.applyDuration }}</p>
            <p><span>申请原因：</span>
                {{formInfo && formInfo.applyReason}}
            </p>
        </div>
      </div> -->
      <div class="item-title item-public">
        <div class="public-title"><span class="title-border"></span>基本信息</div>
      </div>
      <div class="item-public">
        <div class="public-label">开始日期</div>
        <div class="public-value">{{ formInfo && formInfo.beginTime }}</div>
      </div>
      <div class="item-public">
        <div class="public-label">结束日期</div>
        <div class="public-value">{{ formInfo && formInfo.endTime }}</div>
      </div>
      <div class="item-public">
        <div class="public-label">申请时长（天）</div>
        <div class="public-value">{{ formInfo && formInfo.applyDuration }}</div>
      </div>
      <div class="item-public">
        <div class="public-label">申请原因</div>
        <div class="public-value">{{ formInfo && formInfo.applyReason }}</div>
      </div>
    </div>
  </template>
  
<script>
import Taro from '@tarojs/taro'
import request from "@/utils/request";
import { form } from "@/api";
import moment from "moment";
import "./index.scss";
export default {
    props:{
        formState:{
            type:Object
        }
    },
    data() {
      return {
        remark: "",
        formValue:{
            id: "27f6fc10adf0f397ad494147de65009c",
            beginTime: null,
            endTime: null,
            startTimeEx: 0,
            endTimeEx: 0,
            day: null,
            applyReason: ""
        },
        exArr: ['全天', '上午', '下午'],
        exArrMap: ['all_day', 'afternoon', 'forenoon'],
        isOpenedToast: false,
        toastText: "",
        start: null,
        end: null,
        formInfo: null
      };
    },
    created() {
        this.getInfo();
    },
    methods: {
      getInfo(){
        request.get(`/crm-sfa/v1/overtime/overtimeApply/findByBusinessNo`,{businessNo: this.formState.businessFormNo}).then(res => {
            this.formInfo = res
        })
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
      }
    },
  };
  </script>
  