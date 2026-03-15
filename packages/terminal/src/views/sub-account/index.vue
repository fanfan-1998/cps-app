<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:27:27
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-10-13 15:53:56
 * @Description: 子账号
-->
<template>
  <bm-layout title="创建子账号" :header="true">
    <view class="sub-account">
      <view class="sub-account-form">
        <view class="account-form-item">
          <view class="form-title">账号姓名</view>
          <input
            class="form-input"
            :value="accountData.fullName"
            @input="(e) => handleInput('fullName', e)"
            placeholder="输入子账号姓名"
          />
        </view>
        <view class="account-form-item">
          <view class="form-title">手机号</view>
          <input
            type="number"
            :maxlength="11"
            class="form-input"
            :value="accountData.userPhone"
            @input="(e) => handleInput('userPhone', e)"
            placeholder="输入子账号手机号"
          />
        </view>
        <view class="account-form-item">
          <view class="form-title">验证码</view>
          <input
            type="number"
            :maxlength="6"
            class="form-input"
            :value="accountData.smsValidateCode"
            @input="(e) => handleInput('smsValidateCode', e)"
            placeholder="输入验证码"
          />
          <view class="code-button" @tap="handleGetCode">
            {{ countDown > 0 ? countDown + "s" : "获取验证码" }}
          </view>
        </view>
        <view class="account-form-item">
          <view class="form-title">登录密码</view>
          <input
            type="password"
            class="form-input"
            :value="accountData.userPassword"
            @input="(e) => handleInput('userPassword', e)"
            placeholder="输入子账号登录密码"
          />
        </view>
        <view class="account-form-item">
          <view class="form-title">确认密码</view>
          <input
            type="password"
            class="form-input"
            :value="accountData.confirmPassword"
            @input="(e) => handleInput('confirmPassword', e)"
            placeholder="输入确认密码"
          />
        </view>
        <view class="bm-button bm-button-linear" @tap="handleAddAccount"
          >新增账号</view
        >
      </view>

      <view class="sub-account-list">
        <view class="title">已有子账号信息</view>
        <view class="account-list-container">
          <view
            class="account-item"
            v-for="(item, index) in accountList"
            :key="index"
          >
            <view class="left">
              <view class="name"
                >姓名：&nbsp;&nbsp;&nbsp;&nbsp;{{ item.fullName }}</view
              >
              <view>手机号：{{ item.userPhone }}</view>
            </view>
            <view class="right">
              <view class="delete-button" @tap="handleDeleteAccount(item)"
                >删除</view
              >
            </view>
          </view>

          <view class="no-scan-record" v-if="!accountList.length">
            <view class="img" />
            暂无数据
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import List from "./component/list/index.vue";
import { login } from "@/api";
import request from "../../utils/request";
import { encrypt } from "@/utils/common";
import "./index.scss";

const {
  GET_SUB_ACCOUNT_LIST,
  CREATE_SUB_ACCOUNT,
  DELETE_SUB_ACCOUNT,
  SEND_CODE_SMS,
} = login;

export default {
  name: "Agreement",
  components: {
    "agreement-list": List,
  },
  data() {
    return {
      accountData: {
        fullName: "",
        userPhone: "",
        smsValidateCode: "",
        userPassword: "",
        confirmPassword: "",
        gender: "1",
        accountType: "2",
      },
      accountList: [],
      countDown: 0,
      countDownTimer: null,
    };
  },
  created() {
    this.getSubAccountList();
  },
  methods: {
    // 输入内容处理
    handleInput(key, value) {
      this.accountData[key] = value.detail.value;
    },
    // 新增账号
    handleAddAccount() {
      const data = Object.values(this.accountData);
      const emptyData = data.filter((value) => !value || value.length === 0);
      if (emptyData.length) {
        Taro.showToast({
          title: "内容不能为空",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      const phoneReg = /^1[23456789]\d{9}$/;
      const isPhone = phoneReg.test(this.accountData.userPhone);
      if (!isPhone) {
        Taro.showToast({
          title: "手机号格式有误",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      if (this.accountData.userPassword !== this.accountData.confirmPassword) {
        Taro.showToast({
          title: "两次密码输入有误",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      const user = Taro.getStorageSync("userInfo");
      const { participatorCode } = user;
      const postData = {
        ...this.accountData,
        userName: this.accountData.userPhone,
        userPassword: encrypt(this.accountData.userPassword),
        terminalList: [{ terminalCode: participatorCode }],
        userType: "",
      };
      Taro.showLoading({
        title: "创建账户中...",
      });
      request
        .post(CREATE_SUB_ACCOUNT, postData)
        .then((res) => {
          Taro.hideLoading();
          if (res) {
            Taro.showToast({
              title: "创建成功",
              icon: "success",
              duration: 3000,
            });
            this.getSubAccountList();
            this.cleanUser();
          }
        })
        .catch((err) => {
          Taro.showToast({
            title: "创建失败",
            duration: 3000,
          });
          Taro.hideLoading();
        });
    },
    // 删除子账号
    handleDeleteAccount(item) {
      const _this = this;
      Taro.showModal({
        title: "提示",
        content: `是否确认删除 ${item.fullName} 账号？`,
        success: (res) => {
          if (res.confirm) {
            request.delete(DELETE_SUB_ACCOUNT + `?ids=${item.id}`).then(resspinse => {
              Taro.showToast({
                title: "删除成功",
                duration: 3000,
              });
              _this.getSubAccountList();
            });
          }
        },
      });
    },
    // 获取验证码
    handleGetCode() {
      if (this.countDown > 0) {
        return;
      }
      const phoneReg = /^1[23456789]\d{9}$/;
      const isPhone = phoneReg.test(this.accountData.userPhone);
      if (!isPhone) {
        Taro.showToast({
          title: "手机号格式有误",
          icon: "none",
          duration: 3000,
        });
        return;
      }
      const query = `?phone=${this.accountData.userPhone}&type=terminal&smsType=50`
      request
        .post(SEND_CODE_SMS + query)
        .then((res) => {
          Taro.showToast({
            title: "已发送 注意接收",
            icon: "none",
            duration: 3000,
          });
          this.countDown = 60;
          this.countDownTimer = setInterval(() => {
            if (this.countDown > 0) {
              this.countDown--;
            } else {
              this.countDown = 0;
              clearInterval(this.countDownTimer);
            }
          }, 1000);
        });
    },
    // 获取子账号列表
    getSubAccountList() {
      const user = Taro.getStorageSync("userInfo");
      const { account } = user;
      request
        .get(GET_SUB_ACCOUNT_LIST, {
          userNames: account,
        })
        .then((response) => {
          if (response && response.length) {
            const currentUser = response[0]
            this.accountList = currentUser.subTerminalUserVos;
          }
        });
    },
    // 清除字段内容
    cleanUser() {
      this.accountData = {
        fullName: "",
        userPhone: "",
        smsValidateCode: "",
        userPassword: "",
        confirmPassword: "",
        gender: "1",
        accountType: "2",
      }
    }
  },
};
</script>
