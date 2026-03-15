<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:47:21
 * @Description: 找回密码
-->

<template>
  <bm-layout
    title="找回密码"
    :header="true"
  >
    <view class="forgotpassword-box">
      <view class="forgotpassword">
        <view class="fp-body">
          <view class="fp-form bm-form">
            <bm-title title="找回密码">
              <InputCode
                v-show="isCode"
                :api="api"
                :on-change="handleChangeCode"
                @getPhoneTestId="getPhoneTestId"
              />
              <view
                v-show="!isCode"
                class="form-item"
              >
                <view class="form-item-label">
                  密码
                </view>
                <view class="form-item-control">
                  <view class="form-item-control-input">
                    <InputPassword :on-change="handleChangePassword" />
                  </view>
                  <view class="form-item-explain">
                    <view
                      class="form-item-explain-default"
                    >
                      6-20个字符可以是数字、大小写英文字母
                    </view>
                  </view>
                </view>
              </view>
            </bm-title>
          </view>
          <view class="footer">
            <view
              :class="`bm-button ${!disabled && 'bm-button-linear'}`"
              @tap="submit"
            >
              {{ btnName }}
            </view>
          </view>
        </view>
      </view>
    </view>
    <bm-message />
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import InputPassword from "../login/components/input-password/index.vue";
import InputCode from "../login/components/input-code/index.vue";
import request from "../../utils/request";
import { login } from "@/api";
import {encrypt} from '@/utils/common';
import "./index.scss";
const phoneReg = /^1[23456789]\d{9}$/;
export default {
  name: "Forgotpassword",
  components: {
    InputPassword,
    InputCode
  },
  data() {
    return {
      api: login.LOGIN_RESET_PW,
      title: "找回密码",
      btnName: "下一步",
      phone: "",
      password: "",
      code: "", // 验证码
      isCode: true,
      disabled: true, // 按钮可操作性
      phoneTestId:"", //校验手机号返回的id
    };
  },
  mounted() {
    const currentInstance = Taro.getCurrentInstance();
    const getApp = Taro.getApp();
    const currentPages = Taro.getCurrentPages();
    const getSystemInfo = Taro.getSystemInfo();
    const getSystemInfoSync = Taro.getSystemInfoSync();
    Taro.getSystemInfo({
      success: res => {
        const {
          system, // 手机系统
          model, // 手机型号
          screenHeight, // 可视区高度
          statusBarHeight, // 手机状态栏高度
          windowHeight, // 手机窗口高度
          windowWidth // 手机窗口宽度
        } = res;
        console.log({
          system,
          model,
          screenHeight,
          statusBarHeight,
          windowHeight,
          windowWidth
        });
        console.log("router", this.$router);
      }
    });
    // const
    console.log({
      currentInstance,
      getApp,
      currentPages,
      getSystemInfo,
      getSystemInfoSync
    });
  },
  methods: {
    /**
     * 获取验证码之前校验手机号返回的id
     * @param id
     */
     getPhoneTestId(id){
      this.phoneTestId = id;
    },
    check() {
      const isPhone = phoneReg.test(this.phone);
      const isCode = this.code && this.code.length === 6;
      const isPassword = this.password && this.password.length >= 6;
      if (this.isCode) {
        if (isPhone && isCode) {
          this.disabled = false;
        } else {
          this.disabled = true;
        }
      } else {
        if (isPassword) {
          this.disabled = false;
        } else {
          this.disabled = true;
        }
      }
    },
    handleChangeCode(e) {
      Object.assign(this.$data, e);
      this.check();
    },
    handleChangePassword(e) {
      this.password = e.target.value;
      this.check();
    },
    getRule() {},
    async submit() {
      if(!this.disabled) {
        if (this.isCode) {
          request.post(`${login.CHECK_CODE}?verificationCode=${this.code}&phone=${this.phone}`).then(res => {
            if(res){
              this.isCode = false;
              this.disabled = true;
              this.title = "请设置密码";
              this.btnName = "完成设置";
            }else {
              Taro.showToast({
                title: '验证码不正确!',
                duration:3000,
                icon:"error"
              })
            }
          })

        } else {
          // const res = await request.post(login.LOGIN_RESET, {
          //   twpbmjhfxodboggf: this.phone,
          //   vfymxygsefoeapvk: this.code,
          //   penijmgsbybkfjvr: this.password
          // });
          // if (res) {
          //   Taro.atMessage({
          //     message: '设置成功',
          //     type: 'success'
          //   })
          //   Taro.redirectTo({
          //     url: "/views/login/index"
          //   });
          // }
          request.patch(login.UPDATE_PASSWORD, {
            ids:[this.phoneTestId],
            password:encrypt(this.password)
          }).then(() => {
            Taro.atMessage({
              message: '设置成功',
              type: 'success'
            })
            setTimeout(() => {
              Taro.redirectTo({
                url: "/views/login/index"
              });
            }, 1500);

          })
        }
      }
    }
  }
};
</script>
