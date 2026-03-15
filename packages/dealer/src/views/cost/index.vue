<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-17 15:19:22
 * @Description:
-->
<template>
  <bm-layout title="费用" :header="true">
    <div class="cost-wrap">
      <div class="p1">
        <view
          @tap="() => doPage(1)"
        >
          费用明细<bm-icon type="bm-right-line" />
        </view>
      </div>
      <!-- <div class="p2">
        <span
          @click="() => doPage(2)"
          @tap="() => doPage(2)"
        >
          核销明细<bm-icon type="bm-right-line" />
        </span>
      </div> -->
      <div class="p3">
        <!-- <bm-icon type="bm-rmb-circle" /> -->
        <div class="image"></div>
      </div>
      <div class="p4">
        <label>¥</label><span>{{summaryData.unBilledFee?Number(summaryData.unBilledFee).toFixed(2):'0.00'}}</span>
      </div>
      <div class="p5">
        未上账费用
      </div>
      <div class="costs">
        <div
          v-for="cost in costs"
          :key="cost.title"
          class="costs-item"
        >
          <div class="sp1">
            {{ cost.num }}
          </div>
          <div class="sp2">
            {{ cost.title }}
          </div>
        </div>
      </div>
      <!-- <div class="p6">
        <at-button
          type="primary"
          circle
          :on-click="visibleModal"
        >
          申请核销
        </at-button>
      </div> -->
      <bm-modal
        title="请输入本次核销费用"
        :visible="visible"
        :on-cancel="visibleModal"
        :on-ok="approve"
        ok-text="确认提交"
      >
        <div class="verify">
          <div class="verify-input">
            <at-input />
          </div>
          <div class="verify-tip">
            *未核销费用为100.00
          </div>
        </div>
      </bm-modal>
    </div>
  </bm-layout>
</template>
<script>
import Taro from '@tarojs/taro';
import request from "@/utils/request";
import { cost } from "@/api";
import "./index.scss"

export default {
  name: 'Cost',
  data() {
    return {
      visible: false,
      costs: [
        {
          num: '0.00',
          title: "费用总计",
        },
        {
          num: '0.00',
          title: "已上账费用"
        },
        {
          num: '0.00',
          title: "未上账费用"
        }
      ],
      summaryData:{}
    }
  },
  methods: {
    // 获取费用汇总
    async getCostSummary(){
      const _params = {
        dealerCode: Taro.getStorageSync('userInfo').participatorCode,
      }
      const res = await request.get(cost.COST_SUMMEARY,_params)
      if(res){
        this.summaryData = res
        this.costs[0].num = res.totalAmount?res.totalAmount.toFixed(2):'0.00'
        this.costs[1].num = res.billedFee?res.billedFee.toFixed(2):'0.00'
        this.costs[2].num = res.unBilledFee?res.unBilledFee.toFixed(2):'0.00'
      }
    },
    doPage(num) { 
      if(num === 1) {
        Taro.navigateTo({
          url: "/views/cost/detail/index"
        });
      }else if(num === 2) {
        Taro.navigateTo({
          url: "/views/cost/verify/index"
        });
      }

    },
    approve() {

    },
    visibleModal() {
      this.visible = !this.visible
    }
  },
  mounted(){
    this.getCostSummary()
  }
}

</script>
