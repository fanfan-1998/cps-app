<template>
  <bm-layout
    title="店员管理"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <div class="shop-assistant_page">
      <span class="title">新增店员</span>
      <div class="card right">
        <div><span class="label">店员姓名</span><input v-model="form.fullName"  placeholder="请输入店员姓名" class="value" /></div>
        <div><span class="label">店员手机号</span><input v-model="form.userPhone" placeholder="请输入店员手机号" class="value" /></div>
        <div>
          <span class="label">验证码</span>
          <div class="value">
            <input class="value" v-model="form.smsValidateCode" placeholder="请输入验证码"/>
            <div class="line"></div>
            <span :class="{'value_button': true, 'disabled': countdown}" @click="onCode">{{ countdown ? (countdown + 's') : '获取验证码' }}</span>
          </div>
        </div>
<!--        <div><span class="label">登录密码</span><input class="value" v-model="form.userPassword" type="password" placeholder="请输入密码"/></div>-->
      </div>
      <div class="form-button" @click="saveForm">新增</div>
      <span class="title">已有店员信息</span>
      <div class="list-box">
        <div class="card w66" v-for="(i,index) in accountList" :key="index">
          <div><span class="label">店员姓名</span><span class="value">{{ i.fullName }}</span></div>
          <div><span class="label">店员手机号</span><span class="value">{{ i.userPhone }}</span></div>
          <view class="card-button" @click="deleteAccount(i.id)">删除</view>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "../../utils/request";
import {login} from "../../api";

import './index.scss'
import {encrypt} from "../../utils/common";
export default {
  name: "index",
  data() {
    return {
      countdown: 0,
      form: {
        fullName: '',
        userPhone: '',
        smsValidateCode: '',
        userPassword: '',
        terminalCode: Taro.getStorageSync('terminalVoItem').terminalCode
      },
      accountList: [{}]
    }
  },
  created() {
    this.form.terminalCode = Taro.getStorageSync('terminalVoItem').terminalCode
    this.getBypassAccountList()
  },
  methods: {

    /**
     * 获取验证码
     * @returns {Promise<void>}
     */
    async onCode() {
      console.log('userPhone ===>', this.form.userPhone);
      const _this = this;
      const phone = this.form.userPhone;
      if(_this.countdown) {
        return
      }
      if (phone && phone !== "") {
        // 校验电话号码
        const phoneReg = /^1[23456789]\d{9}$/;
        if (phoneReg.test(phone)) {
          // TODO校验手机号是否存在于终端列表
          const interval = _this.setCountDown();
          try {
            const res = await request.post(`${login.LOGIN_VCODE_GET}?phone=${phone}&type=terminal&smsType=60`);
            console.log('验证码发送成功 ===》', res);
            Taro.showToast({
              title: "发送成功！",
              icon: "none",
              duration: 1000
            });
          } catch (err) {
            this.countdown = 0
            clearInterval(interval)
          }

        } else {
          Taro.hideLoading()
          Taro.showToast({
            title: "请输入正确的手机号！",
            icon: "none",
            duration: 2000
          });
        }
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: "请输入手机号！",
          icon: "none",
          duration: 3000
        });
      }
    },

    /**
     * 获取店员列表
     */
    async getBypassAccountList() {
      const res = await request.get('/crm-cps-mobile/v1/mobile/personalCenter/findAccountInfo',
        {userType: 'terminal', terminalCode: Taro.getStorageSync('terminalVoItem').terminalCode})
      this.accountList = res.subTerminalUserVos || []
    },

    /**
     * 获取验证码
     */
    setCountDown() {
      this.countdown = 60
      const interval = setInterval(() => {
        this.countdown = this.countdown -1
        if(!this.countdown) {
          clearInterval(interval)
        }
      }, 1000)
      return interval
    },

    /**
     * 保存表单
     */
    async saveForm() {
      console.log(this.form);
      const params = {...this.form}
      params.fullName = params.fullName
      params.userPassword = encrypt(params.userPassword)
      const res = await request.post('/crm-cps-mobile/v1/mobile/personalCenter/createStoreClerk', params)
      console.log(res);
      Taro.showToast({
        title: '添加成功',
        icon: 'none',
      })
      this.form = this.$options.data().form
      await this.getBypassAccountList()
    },

    /**
     * 删除账号
     * @param id
     */
    deleteAccount(id) {
      const that = this
      wx.showModal({
        title: '提示',
        content: '确认删除？',
        async success (res) {
          if (res.confirm) {
            const res = await request.delete('/crm-cps-mobile/v1/mobile/personalCenter/delStoreClerk', {id})
            console.log(res);
            wx.showToast({
              title: '删除成功',
              icon: 'none',
            })
            await that.getBypassAccountList()
          } else if (res.cancel) {
          }
        }
      })
    },
  }
}
</script>

<style scoped>

</style>
