<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:57:28
 * @Description:
-->
<template>
  <bm-layout title="费用" :header="true">
    <div class="cost-wrap">
      <div class="p1">
        <!-- <navigator url="/views/cost/detail/index">费用明细<bm-icon type="bm-right-line" /></navigator> -->
        <view @tap="(e) => doPage(1, e)"  class="left">
          费用明细
         <view><bm-icon type="bm-right-line" /></view>
        </view>
      </div>
      <div class="p2">
        <view @tap="(e) => doPage(2, e)" class="left">
          核销明细
          <view><bm-icon type="bm-right-line" /></view>
        </view>
      </div>
      <div class="p3">
        <!-- <bm-icon type="bm-rmb-circle" /> -->
        <div class="image"></div>
      </div>
      <div class="p4">
        <label>¥</label><span>{{ summaryData.unAuditFee }}</span>
      </div>
      <div class="p5">未核销费用</div>
      <div class="costs">
        <div v-for="cost in costs" :key="cost.title" class="costs-item">
          <div class="sp1">
            {{ cost.num }}
          </div>
          <div class="sp2">
            {{ cost.title }}
          </div>
        </div>
      </div>

      <bm-modal
        title="请输入本次核销费用"
        :visible="visible"
        :on-cancel="onCancel"
        :on-ok="submit"
        ok-text="确认提交"
      >
        <div class="verify">
          <div class="verify-input">
            <at-input type="number" :value="inputBalance" :onChange="handleInput" />
          </div>
          <!-- <div class="verify-tip">
            *未核销费用为{{summaryData.unAuditFee?Number(summaryData.unAuditFee).toFixed(2):'0.00'}}
          </div> -->
        </div>
      </bm-modal>
      <bm-toast
        :isOpened="isSuccess"
        :text="text"
        status="success"
        :duration="2000"
        :image="image"
        hasMask
        :onClose="onCloseToast"
      />
    </div>
    <div class="button">
      <view class="bm-button bm-button-linear" @tap="visibleModal">
        申请核销
      </view>
    </div>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { cost } from "@/api";
import { isEmpty, setPrecision } from "@/utils/common";
import "./index.scss";
const _userInfo = Taro.getStorageSync("userInfo");
export default {
  name: "Cost",
  data() {
    return {
      visible: false,
      costs: [
        {
          num: "0.00",
          title: "费用总计",
        },
        {
          num: "0.00",
          title: "已核销费用",
        },
        {
          num: "0.00",
          title: "待审核费用",
        },
      ],
      summaryData: {
        unAuditFee: "0.00",
      },
      inputBalance: "",
      isSuccess: false,
      image: process.env.IMAGES_BASE_URL + '/submit-success.png',
      text: "",
      isFirstSubmit: true,
    };
  },
  methods: {
    onCloseToast() {
      this.isSuccess = false;
    },
    //  监听输入事件
    handleInput(val) {
      this.inputBalance = val;
    },
    // 获取费用汇总
    async getCostSummary() {
      const _params = {
        // loginUserToken: Taro.getStorageSync('userInfo').loginUserToken,
        terminalCode: _userInfo.participatorCode,
      };
      const res = await request.get(cost.COST_SUMMEARY, _params);
      if (res && res !== true) {
        this.summaryData = {
          ...res,
          unAuditFee: setPrecision(res.unAuditFee || 0),
        };
        this.costs[0].num = setPrecision(res.totalAmount || 0);
        this.costs[1].num = setPrecision(res.auditedFee || 0);
        this.costs[2].num = setPrecision(res.unApproveFee || 0);
      }
    },
    doPage(num, e) {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }

      if (num === 1) {
        Taro.navigateTo({
          url: "/views/cost/detail/index",
        });
      }
      if (num === 2) {
        Taro.navigateTo({
          url: "/views/cost/verify/index",
        });
      }

    },
    // 申请核销
    async approve() {
      const _params = {
        amount: this.inputBalance,
        terminalCode: _userInfo.participatorCode,
      };
      const res = await request.post(cost.CREATED_VERIFY, _params);
      if (res) {
        this.visible = !this.visible;
        this.isSuccess = true;
        this.text = "提交成功";
        this.isFirstSubmit = true;
        this.inputBalance = ''
      }
      this.isFirstSubmit = true;
      this.getCostSummary();
    },
    submit() {
      if (isEmpty(this.inputBalance)) {
        Taro.hideLoading()
        Taro.showToast({
          title: "金额不能为空",
          icon: "none",
          duration: 3000
        });
        return;
      }
      if (
        !/^(([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/.test(
          this.inputBalance
        )
      ) {
        Taro.hideLoading()
        Taro.showToast({
          title: "输入金额有误",
          icon: "none",
          duration: 3000
        });
        return;
      }
      if (Number(this.inputBalance) > Number(this.summaryData.unAuditFee)) {
        Taro.hideLoading()
        return Taro.showToast({
          title: `输入值不能大于当前未核销费用${this.summaryData.unAuditFee}`,
          icon: "none",
          duration: 3000
        });
      }
      this.isFirstSubmit && this.approve();
      this.isFirstSubmit = false;
    },
    onCancel() {
      this.visible = false;
    },
    visibleModal() {
      if (this.summaryData.unAuditFee) {
        this.visible = !this.visible;
      }
      if (!this.summaryData.unAuditFee) {
        Taro.hideLoading()
        return Taro.showToast({
          title: "暂无需要核销的费用",
          icon: "none",
          duration: 3000
        });
      }
    },
  },
  mounted() {
    this.getCostSummary();
  },
};
</script>
