<!--
 * @Author: yangzhang
 * @Date: 2022-09-29 16:59:22
 * @LastEditors: FengJie
 * @LastEditTime: 2022-10-10 10:06:43
 * @Descripttion:
-->
<template>
  <div class="leave-wrapper">
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />申请信息
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        出差人员
      </div>
      <div class="public-value">
        {{ formInfo.userName }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        出差开始时间
      </div>
      <div class="public-value">
        {{ formInfo.beginTime }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        出差结束时间
      </div>
      <div class="public-value">
        {{ formInfo.endTime }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        出差地点
      </div>
      <div class="public-value">
        {{ formInfo.travelAddress }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        出差目的
      </div>
      <div class="public-value">
        {{ formInfo.travelObjective }}
      </div>
    </div>
  </div>
</template>
<script>
import "./index.scss";
import request from "@/utils/request";
export default {
  props:{
    formState:{
      type:Object
    }
  },
  data(){
      return {
          formInfo:{}
      }
  },
  mounted(){
    this.getInfo()
  },
  methods:{
      getInfo(){
        request.get(`/crm-sfa/v1/travel/travelApply/findByBusinessNo?businessNo=${this.formState.businessFormNo}`).then(res => {
            this.formInfo = res
        })
      }
  }
}
</script>
