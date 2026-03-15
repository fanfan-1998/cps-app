<template>
  <bm-layout
    title="注册状态"
    :header="true"
  >
    <div class="register-terminal-page">
      <div class="register-terminal-list">
        <div class="card" v-for="(i,index) in list" :key="index">
          <div class="card-header card-row">
            <span>终端{{index + 1}}</span>

            <img
              class="icon"
              src="../../../../assets/images/status_icon_sxg/audit_pending_triangle.png"
              v-if="i.processStatus == '2'"
            />
            <img
              class="icon"
              src="../../../../assets/images/status_icon_sxg/pass_triangle.png"
              v-if="i.processStatus == '3'"
            />
            <img
              class="icon"
              src="../../../../assets/images/status_icon_sxg/rejection_triangle.png"
              v-if="i.processStatus == '4'"
            />
<!--            <span>{{ i.processStatus === "2" ? "审批中" : i.processStatus === "3" ? "通过" : i.processStatus === "4"? "驳回": i.processStatus === "5" ? "追回": i.processStatus === "6" ? '关闭': '待提交'}}</span>-->
          </div>
          <div class="card-body" >
            <div class="card-row">
              <span class="color777">联系人:</span>
              <span class="label">{{ i.shopkeeperName }}</span>
            </div>
            <div class="card-row">
              <span class="color777">联系电话:</span>
              <span class="label">{{ i.shopkeeperPhone }}</span>
            </div>
            <div class="card-row">
              <span class="color777">终端店铺名称:</span>
              <span class="label">{{ i.terminalName }}</span>
            </div>
            <div class="card-row">
              <span class="color777">提交审核日期:</span>
              <span class="label">{{ i.approvalTime }}</span>
            </div>
            <div class="card-row">
              <span class="color777">通过审核日期:</span>
              <span class="label">{{ i.auditTime }}</span>
            </div>
        </div>
        </div>
      </div>
      <div class="button-box">
        <div class="button-sxg" @click="goPage">注册终端</div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import './index.scss'
import request from "../../../../utils/request";
export default {
  name: "index",
  data() {
    return {
      list: []
    }
  },
  onShow() {
    this.getData()
  },
  methods: {
    goPage() {
      Taro.navigateTo({
        url: '/views/register/index',
      });
    },
      getData() {
        wx.login({
          success: async (res) => {
            const res1 = await request.get("/crm-cps-mobile/v1/wx/wxApplet/findOpenidByCheckCodeAndIdentityType", {
              checkCode: res.code,
              identityType: "terminal",
            })

            const res2 = await request.get("/crm-mdm/v1/terminal/terminal/findByDto", {openId:  res1.openId, page:1,size: 10000});
            console.log(res2);
            this.list = res2.records
          }
        })
      },
  }
}
</script>

<style scoped>

</style>
