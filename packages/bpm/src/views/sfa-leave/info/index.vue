<!--
 * @Author: yangzhang
 * @Date: 2022-09-29 16:59:22
 * @LastEditors: FengJie
 * @LastEditTime: 2022-10-15 10:09:29
 * @Descripttion:
-->
<template>
  <div class="leave-wrapper">
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />基本信息
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        请假人
      </div>
      <div class="public-value">
        {{ formInfo.userName }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        请假类型
      </div>
      <div class="public-value">
        {{ leaveTypeName }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        开始时间
      </div>
      <div class="public-value">
        {{ formInfo.beginTime }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        结束时间
      </div>
      <div class="public-value">
        {{ formInfo.endTime }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        请假时长
      </div>
      <div class="public-value">
        {{ formInfo.leaveDuration }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        请假说明
      </div>
      <div class="public-value">
        {{ formInfo.leaveReason }}
      </div>
    </div>
    <div>
      <div class="public-label">
        附件
      </div>
      <div>
        <UploadImage
          :props-file-list="formInfo.attachmentList"
          disabled
        />
      </div>
    </div>
  </div>
</template>
<script>
import "./index.scss";
import request from "@/utils/request";
import UploadImage from "@/components/v-upload-image/index";
export default {
  components:{
    UploadImage,
  },
  props:{
    formState:{
      type:Object
    }
  },
  data(){
      return {
          formInfo:{},
          leaveList:[]
      }
  },
  computed:{
    /**
     * 根据数据字段解析请假类型
     */
    leaveTypeName(){
        if(this.leaveList.length && this.formInfo.leaveType){
          const obj = this.leaveList.find(elem => elem.dictCode === this.formInfo.leaveType);
          return obj ? obj.dictValue : ''
        }
        return ''
    }
  },
  mounted(){
    this.getLeaveList();
    this.getInfo();
  },
  methods:{
      getInfo(){
        request.get(`/crm-sfa/v1/sfa/leaveVo/findSfaLeaveById`,{id:this.formState.businessFormNo}).then(res => {
            this.formInfo = res
            res.attachmentList && res.attachmentList.length && this.setImagUrl(res.attachmentList)
        })
      },
      setImagUrl(arr){
        arr.forEach((v)=>{
          v.url = "/crm-venus/v1/venus/images/" + v.fileCode + ".id"
        })
        console.log('arr---->',arr);
      },
      /**
     * 获取请假类型数据字典
     */
      getLeaveList() {
        request.get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", {
          dictTypeCode: "leave_type",
          pageSize: 20,
        })
        .then((res) => {
          this.leaveList = res;
        });
    },
  }
}
</script>
