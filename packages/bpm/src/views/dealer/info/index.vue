<!--
 * @Author: yangzhang
 * @Date: 2022-09-29 16:59:22
 * @LastEditors: FengJie
 * @LastEditTime: 2022-10-14 10:44:29
 * @Descripttion:
-->
<template>
  <div>
    <div class="leave-wrapper">
      <div class="item-title item-public">
        <div class="public-title">
          <span class="title-border" />基础信息
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          经销商名称
        </div>
        <div class="public-value">
          {{ formInfo.customerName }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          客户类型
        </div>
        <div class="public-value">
          {{ customerTypeName }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          所属组织
        </div>
        <div class="public-value">
          {{ formInfo.orgName }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          渠道
        </div>
        <div class="public-value">
          {{ channelInfo }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          所属客户组织
        </div>
        <div class="public-value">
          {{ formInfo.customerOrgName }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          客户法人代表
        </div>
        <div class="public-value">
          {{ formInfo.legalRepresentative }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          客户联系方式
        </div>
        <div class="public-value">
          {{ formInfo.customerContact }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          客户注册地址
        </div>
        <div class="public-value">
          {{ formInfo.registeredAddress }}
        </div>
      </div>
    </div>
    <div
      v-show="formInfo.contactList&&formInfo.contactList.length"
      class="leave-wrapper"
    >
      <div class="item-title item-public">
        <div class="public-title">
          <span class="title-border" />联系人1信息
        </div>
      </div>
      <div
        v-for="(val,inx) in formInfo.contactList"
        :key="inx"
      >
        <div
          v-if="inx > 0"
          class="userDel"
        >
          联系人{{ inx + 1 }}
        </div>
        <div class="item-public">
          <div class="public-label">
            联系人姓名
          </div>
          <div class="public-value">
            {{ val.contactName }}
          </div>
        </div>
        <div class="item-public">
          <div class="public-label">
            联系人电话
          </div>
          <div class="public-value">
            {{ val.contactPhone }}
          </div>
        </div>
      </div>
    </div>
    <div
      v-show="formInfo.dockingList&&formInfo.dockingList.length"
      class="leave-wrapper"
    >
      <div class="item-title item-public">
        <div class="public-title">
          <span class="title-border" />对接关系1
        </div>
      </div>
      <div
        v-for="(val,inx) in formInfo.dockingList"
        :key="inx"
      >
        <div
          v-if="inx > 0"
          class="userDel"
        >
          对接关系{{ inx + 1 }}
        </div>
        <div class="item-public">
          <div class="public-label">
            所属渠道
          </div>
          <div class="public-value">
            {{ val.dockChannel }}
          </div>
        </div>
        <div class="item-public">
          <div class="public-label">
            对接人姓名
          </div>
          <div class="public-value">
            {{ val.fullName }}
          </div>
        </div>
        <div class="item-public">
          <div class="public-label">
            对接人岗位
          </div>
          <div class="public-value">
            {{ val.positionName }}
          </div>
        </div>
        <div class="item-public">
          <div class="public-label">
            对接人电话
          </div>
          <div class="public-value">
            {{ val.contact }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import "./index.scss";
import request from "@/utils/request";
import { dealer } from "@/api";
export default {
  props:{
    formState:{
      type:Object
    }
  },
  data(){
      return {
          formInfo:{},
          channelInfo:'',
          customerTypeName:'',
      }
  },
  mounted(){
    this.getInfo()
  },
  methods:{
    getInfo(){
      request.get(`/crm-mdm/v1/customer/customer/findDetailsByIdOrCode?customerCode=${this.formState.businessFormNo}`).then(res => {
          this.formInfo = res
          this.getChannel(res)
          this.getCustomerType(res.customerType)
      })
    },
    /**
     * 获取渠道
     */
    getChannel(obj) {
      request.get(dealer.CHANNEL, { dictTypeCode: "channel" }).then((res) => {
        if(res.length){
          // 基础信息渠道
          const infoInx = res.findIndex((val)=> val.dictCode === obj.channel)
          this.channelInfo = res[infoInx].dictValue
          // 对接信息渠道
          obj&&obj.dockingList&&obj.dockingList.length&&obj.dockingList.forEach((d)=>{
            const dockInx = res.findIndex((val)=> val.dictCode === d.channel);
            if(dockInx !== -1){
              d.dockChannel = res[dockInx].dictValue
            }
          })
        }
      });
    },
    /**
     * 客户类型
     */
    getCustomerType(type) {
      request
        .get(dealer.CHANNEL, { dictTypeCode: "customer_type" })
        .then((res) => {
          if(res.length){
            const infoInx = res.findIndex((val)=> val.dictCode === type);
            if(infoInx !== -1){
              this.customerTypeName = res[infoInx].dictValue
            }

          }
        });
    },

  }
}
</script>
