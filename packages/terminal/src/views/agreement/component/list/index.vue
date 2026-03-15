<!--
 * @Author: chenlei
 * @Date: 2021-08-12 17:08:46
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-01 15:34:04
 * @Description:
-->
<template>
  <div class="agreement-list">
    <div
      v-for="item in dataList"
      :key="item.id"
      class="agreement-list-item"
      @tap="() => approveStatus === 1 ? handleOnSign(item) : ''"
    >
      <div
        v-if="approveStatus === 0"
        :class="`right ${getClass}`"
      >
        <bm-icon type="bm-label-status" />
        <span class="sp">{{ getApproveStatus(item) }}</span>
      </div>
      <div
        v-if="approveStatus === 1"
        :class="`right ${getClass}`"
      >
        <bm-icon type="bm-label-status" />
        <span class="sp">
          <bm-form-text
            :value="item.agreementStatus"
            dict-code="AgreementStatus"
          />
        </span>
      </div>
      <div class="p1">
        {{ approveStatus === 0 ? item.templateName : item.agreementName }}
      </div>
      <div class="p2">
        {{ item.desc }}
      </div>
      <div
        v-if="approveStatus === 0"
        class="p3 split-line"
      >
        <at-tag
          v-for="tag in item.templatePolicyNames"
          :key="tag"
          size="small"
        >
          {{ tag }}
        </at-tag>
      </div>
      <div
        v-if="approveStatus === 1"
        class="p3 split-line"
      >
        <at-tag
          v-for="tag in item.policyNames"
          :key="tag"
          size="small"
        >
          {{ tag }}
        </at-tag>
      </div>
<!--      <div-->
<!--        v-if="approveStatus === 1"-->
<!--        class="p4"-->
<!--      >-->
<!--        <label class="sp1">经销商签署状态</label>-->
<!--        <span class="sp2">-->
<!--          <bm-form-text-->
<!--            :value="item.dealerSignStatus"-->
<!--            dict-code="signStatus"-->
<!--          />-->
<!--          <span>({{ item.relationDealer || '-' }})</span>-->
<!--        </span>-->
<!--      </div>-->
<!--      <div-->
<!--        v-if="approveStatus === 1"-->
<!--        class="p4 split-line"-->
<!--      >-->
<!--        <label class="sp1">品牌方签署状态</label>-->
<!--        <span class="sp2">-->
<!--          <bm-form-text-->
<!--            :value="item.signStatus"-->
<!--            dict-code="signStatus"-->
<!--          />-->
<!--          <span>({{ item.tenantCode || '-' }})</span>-->
<!--        </span>-->
<!--      </div>-->
      <div
        class="p4"
      >
        <label class="sp1">上级供货商</label>
        <span class="sp2">
          <span>{{ item.suppliersName }}</span>
        </span>
      </div>
      <div class="p4">
        <label class="sp1">协议有效期</label>
        <span class="sp2">
          <span>{{ ymdTime(item.effectiveStartTime) }}</span>
          <span class="segmentation">至</span>
          <span> {{ ymdTime(item.effectiveEndTime) }}</span>
        </span>
      </div>
      <div
        v-if="approveStatus != 1"
        class="p4"
      >
        <label class="sp1">签署有效期</label>
        <span class="sp2">
          <span>{{ ymdTime(item.signStartTime) }}</span>
          <span class="segmentation">~</span>
          <span>{{ ymdTime(item.signEndTime) }}</span>
        </span>
      </div>


      <div
        v-if="approveStatus == 1"
        class="p4"
      >
        <label class="sp1">签署时间</label>
        <span class="sp2">
          <span>{{ item.signTime }}</span>
        </span>
      </div>

      <div
        v-if="approveStatus === 1"
        class="p5"
      >
        <div class="title">
          累计收益情况
        </div>
        <div class="income-situation">
          <div
            v-for="profit in item.rewardStatisticsVos"
            :key="profit.name"
            class="income-situation-item"
          >
            <div class="sp1">
              {{ profit.amount }}
            </div>
            <div class="sp2">
              {{ profit.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="p6">
        <at-button
          v-if="approveStatus === 0 && item.status === 1"
          size="small"
          type="secondary"
          :on-click="() => handleOnSign(item)"
        >
          去签署
        </at-button>
        <!-- <at-button
          v-if="approveStatus === 1"
          size="small"
          type="secondary"
          circle
          :on-click="() => handleOnSign(item)"
        >
          查看协议
        </at-button> -->
      </div>
    </div>
  </div>
</template>

<script>
  import Taro from "@tarojs/taro";
  import moment from "moment";
  import { ymdTime } from "@/utils/common";
  import "./index.scss"
  const today = new Date()
  export default {
    name: 'AgreementList',
    props: {
      approveStatus: {
        type: Number,
        default: () => 0
      },
      data: {
        type: Array,
        default: () => []
      }
    },
    watch:{
      data(val){
        if(val){
          console.log("val ===>", val);
          const today = moment(this.today).valueOf();
          this.dataList = val.map(a=>{
            let status = 0
            const signStartTime = moment(a.signStartTime).valueOf();
            const signEndTime = moment(a.signEndTime).valueOf();
            if(today >= signStartTime && today <= signEndTime){
              status = 1
            }
              return{
                ...a,
                rewardStatisticsVos: a.rewardStatisticsVos?.filter(i => i.flag === "1"),
                status
              }
            })
        }
      }
    },
    data() {
      return {
        today,
        dataList:[]
      }
    },
    computed: {
      getClass() {
        if(process.env.TARO_ENV === 'weapp') {
          return 'right-weapp'
        }
        return '';
      }
    },
    methods: {
      ymdTime,
      handleOnSign(item) {
        const { templateCode, id } = item;
        Taro.navigateTo({
          url: `/views/agreement/detail/index?code=${templateCode}&id=${id}&status=${this.approveStatus}`
        });
      },
      getApproveStatus({effectiveEndTime, effectiveStartTime, systemTime}) {
        let now = moment(systemTime || undefined ).valueOf();
        let effectiveStart = moment(effectiveStartTime).valueOf(), effectiveEnd = moment(effectiveEndTime).valueOf();

        console.log("now>>",now);
        console.log("effectiveStart>>",effectiveStart);
        console.log("effectiveEnd>>>",effectiveEnd);

        if(now < effectiveStart) {
          return "未开始"
        }else if(now >= effectiveStart && now <= effectiveEnd) {
          return "进行中"
        }else if(now > effectiveEnd) {
          return "已结束"
        }
      }
    }
  }
</script>
