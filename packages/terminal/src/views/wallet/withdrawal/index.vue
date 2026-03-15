<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-09-21 16:01:24
 * @Description: 红包余额提现
-->
<template>
  <bm-layout title="红包余额提现" :header="true">
    <view class="withdrawal-wrap">
      <!-- <view class="header">
        <view class="left"> 到账银行卡</view>
        <view class="right">
          <view class="text1"> 中国银行卡(09201)</view
          ><view class="text2">2小时内到账 </view>
        </view>
      </view> -->
      <view class="content">
        <view class="content-item">
          <view class="title"> 提现金额 </view>
          <view class="input-box">
            <view class="left">¥</view>
            <input
              :maxlength="50"
              :value="inputValue"
              type="digit"
              @input="onChange"
              placeholder="请输入提现金额"
            />
          </view>
          <view class="label">
            红包余额¥<text class="text1">{{ balance }}</text
            >元，<text class="text2" @tap="onExtract">全部提取</text>
          </view>
        </view>
      </view>
      <div class="footer">
        <view class="bm-button bm-button-linear" @tap="submit"> 提现 </view>
      </div>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { mapState } from "vuex";
import { getUrlPrames, isEmpty, getWxCode } from "@/utils/common";
import { wallet } from "@/api";
import request from "@/utils/request";
export default {
  name: "Withdrawal",
  data() {
    return {
      inputValue: "",
      isFirstSubmit: true,
      balance: 0,
      openId: null,
    };
  },
  computed: mapState({
    app: (state) => state.app,
    userInfo: (state) => state.userInfo,
  }),
  created() {
    this.handleGetbalance();
    this.getOpenId();
  },
  methods: {
    getOpenId() {
      const openId = Taro.getStorageSync("openId");
      if (isEmpty(openId)) {
        wx.login({
          success(res) {
            request
              .get(
                "/crm-cps-mobile/v1/wx/wxApplet/findOpenidByCheckCodeAndIdentityType",
                {
                  checkCode: res.code,
                  identityType: "terminal",
                }
              )
              .then((res) => {
                this.openId = res.openId;
                Taro.setStorageSync("openId", res.openId);
              });
          },
        });
      } else {
        this.openId = openId;
      }
    },
    onExtract() {
      this.inputValue = this.balance;
    },
    onChange(e) {
      const value = e.target.value;
      this.inputValue = value;
      // const isNum = /^(([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/;
      // if (Number(value) > Number(this.app.redBalance)) {
      //   this.onExtract();
      // } else {
      //   if (isNum.test(value)) {
      //     this.inputValue = value;
      //   } else {
      //     this.inputValue = setPrecision(value);
      //   }
      // }
    },
    async withdrawal() {
      let obj = getUrlPrames();
      const user = Taro.getStorageSync("userInfo");

      try {
        const res = await request.post(
          wallet.WITHDRAWAL,
          {
            amount: this.inputValue,
            operatorOpenId: user.participatorCode,
            checkCode: this.openId,
            caseKey: obj.caseKey || "weixinpay", // 发大大或者微信
          },
          {
            header: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );
        if (res) {
          Taro.redirectTo({
            url: "/views/wallet/scantips/index",
          });
        } else {
          this.isFirstSubmit = true;
        }
      } catch (e) {
        Taro.hideLoading();
        Taro.showToast({
          title: e.data.message || "error",
          icon: "none",
          duration: 3000,
        });
        this.isFirstSubmit = true;
      }
    },
    handleGetbalance() {
      request
        .get(wallet.SUM_DATA, {
          rewardMethodFlag: "redpacket",
        })
        .then((res) => {
          const { withdrawBalance } = res;
          this.balance = withdrawBalance;
        });
    },
    submit() {
      if (isEmpty(this.inputValue.toString())) {
        Taro.hideLoading();
        Taro.showToast({
          title: "提现金额不能为空",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      if (
        !/^(([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/.test(
          this.inputValue
        )
      ) {
        Taro.hideLoading();
        Taro.showToast({
          title: "输入金额有误",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      if (Number(this.inputValue) > Number(this.balance)) {
        Taro.hideLoading();
        Taro.showToast({
          title: "余额不足",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      this.isFirstSubmit && this.withdrawal();
      this.isFirstSubmit = false;
    },
  },
};
</script>
