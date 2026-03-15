<!--
 * @Author: yangzhang
 * @Date: 2022-09-29 16:59:22
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-05-25 14:12:20
 * @Descripttion:
-->
<template>
  <div>
    <div class="leave-wrapper">
      <div class="item-title item-public">
        <div class="public-title">
          <span class="title-border" />申请信息
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          补打卡日期
        </div>
        <div class="public-value">
          {{ formInfo.applyDate }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          补打卡类型
        </div>
        <div class="public-value">
          {{ repairType }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          未打卡说明
        </div>
        <div class="public-value">
          {{ formInfo.applyReason }}
        </div>
      </div>
      <div>
        <div class="public-label">
          资料
        </div>
        <div>
          <UploadImage
            :props-file-list="formInfo.pictureList"
            disabled
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import "./index.scss";
import request from "@/utils/request";
import { form } from "@/api";
import UploadImage from "@/components/v-upload-image/index";
export default {
  components:{
    UploadImage
  },
  props:{
    formState:{
      type:Object
    }
  },
  data(){
      return {
          formInfo:{},
          repairType:'',
      }
  },
  mounted(){
    this.getInfo()
  },
  methods:{
      getInfo(){
        request.get(`/crm-sfa/v1/attendance/attendanceFillApply/findById?businessNo=${this.formState.businessFormNo}`).then(res => {
            this.formInfo = res
            this.getLeaveList(res)
        })
      },

      /**
     * 获取补打卡类型
     */
    getLeaveList(val) {
     request.get('/crm-mdm/v1/dictionary/dictdata/findTreeByDictTypeCode',{dictTypeCode:'signPlaceCheckType'})
        .then((res) => {
          if(res&&res.length && val && val.recordList){
            res.forEach((d)=>{
              val.recordList.forEach((v)=>{
                if(d.dictCode === v.clockType){
                  this.repairType = d.dictValue
                }
              })
            })
          }
        });
    },
  }
}
</script>
