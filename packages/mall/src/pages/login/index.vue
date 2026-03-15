<!--
 * @Author: chenlei
 * @Date: 2021-07-23 10:32:41
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-04 16:18:05
 * @Description: 登录页面
-->

<template>
  <bm-layout>
    <view class="login">
      <view class="login-logo">
        <image
          class="logo"
          :src="srcImgUrl"
        />
      </view>
      <view class="login-body">
        <view class="bm-form">
          <view v-show="!isCode">
            <view class="form-item">
              <view class="form-item-label">
                手机号码
              </view>
              <view class="form-item-control">
                <view class="form-item-control-input">
                  <input
                    type="number"
                    :maxlength="11"
                    placeholder="请输入手机号"
                    :value="phone"
                    @input="(e) => onChange('phone', e)"
                  >
                </view>
                <!-- <view class="form-item-explain" v-if="phone">
                <view class="form-item-explain-error">请输入手机号</view>
              </view> -->
              </view>
            </view>
            <view class="form-item">
              <view class="form-item-label">
                密码
              </view>
              <view class="form-item-control">
                <view class="form-item-control-input">
                  <InputPassword :on-change="(e) => onChange('password', e)" />
                </view>
              </view>
            </view>
          </view>
          <view v-show="isCode">
            <InputCode
              :prames="{ phone }"
              :on-change="handleChangeCode"
            />
          </view>
          <view class="login-code">
            <view
              class="left"
              @tap="changeLogin"
            >
              {{ isCode ? "密码登录" : "验证码登录" }}
            </view>
            <view
              v-show="!isCode"
              class="right"
              @tap="() => goPage('forget')"
            >
              忘记密码？
            </view>
          </view>
        </view>
        <view class="loginBtn-box">
          <view
            :class="`login-btn ${!disabled && 'login-btn-action'}`"
            @tap="login"
          >
            登录
          </view>
        </view>
        <view class="xieyi-box">
          <view
            :class="checked ? 'tick-checked tick' : 'tick-default tick'"
            @tap="changeCheck"
          />
          <view class="login-text">
            <view class="text1">
              已阅读并同意
            </view>
            <view
              class="text2"
              @tap="() => goPage('xieyi')"
            >
              《用户隐私协议》
            </view>
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import InputPassword from "./components/input-password/index.vue";
import InputCode from "./components/input-code/index.vue";
import request from "../../utils/request";
import { stringify, encrypt} from '../../utils/common';
import { login } from "../../api";
import "./index.scss";
const phoneReg = /^1[23456789]\d{9}$/;
export default {
  name: "Login",
  components: {
    InputPassword,
    InputCode
  },
  data() {
    return {
      openId: null,
      phone: null,
      password: null,
      code: null, // 验证码
      isCode: false, // 是否验证码登录
      loading: false, // 提交按钮状态
      disabled: true, // 登录按钮可提交状态
      checked: false ,// 是否勾选须知
      srcImgUrl:require('../../assets/images/login/logo1.png')
    };
  },
  created() {
    this.getConfig();
  },
  mounted() {},
  methods: {
    /**
     * 获取logo图片配置
     */
    async getConfig() {
      const par: any = {
        dataType: "1",
      };
      let api;
      api = login.CONFIG;
      const res: any = await request.get(api, par);
      if (res && res !== true) {
        console.log(res);
        if (res.cpsAppletsLogoUrl) {
          this.srcImgUrl = res.systemMenuLogoUrl;
        }
      }
    },
    ruleCode() {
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
        if (isPhone && isPassword) {
          this.disabled = false;
        } else {
          this.disabled = true;
        }
      }
    },
    handleChangeCode(e) {
      Object.assign(this.$data, e);
      this.ruleCode();
    },
    onChange(type, e) {
      const value = e.target.value;
      this.$data[type] = value;
      if (type === "phone") {
        this.phone = value !== "" && /^[0-9]*$/.test(value) ? value : null;
      }
      this.ruleCode();
    },
    // 改变登录方式
    changeLogin() {
      this.isCode = !this.isCode;
      this.ruleCode();
    },
    changeCheck() {
      this.checked = !this.checked;
    },
    // 登录事件
    async login() {
      const _this = this;
      if (!this.disabled) {
        if (!this.checked) {
          Taro.showToast({
            title: "请勾选协议",
            icon: "none",
            duration: 2000
          });
          return;
        } else {
          this.$store.commit("outLogin");
          const { phone, password, code } = this.$data;
          const par: any = { twpbmjhfxodboggf: phone, oictwizfeumvvukh: this.openId };
          let api;
          if (this.isCode) {
            par.vfymxygsefoeapvk = code;
            api = login.LOGIN_VERIFICATION;
            const res: any = await request.post(api, par);
            if(res && res !== true) {
              if(res.lastLoginLog && Object.keys(res.lastLoginLog).length) {
                _this.setUserInfo(res);
              } else {
                Taro.navigateTo({
                  url: `/views/setpassword/index?${stringify(par)}`
                });
              }
            }
          } else {
            // par.penijmgsbybkfjvr = password;
            par.pthxivgijazekrss = encrypt(password) // AES256加密
            api = login.LOGIN_PHONE;
            const res = await request.post(api, par);
            if (res) {
              _this.setUserInfo(res);
            }
          }
        }
      }
    },
    setUserInfo (res) {
      this.$store.commit('login', res)
      Taro.reLaunch({
        url: "/pages/index/index"
      });
    },
    // 跳转页面
    goPage(pathType: "xieyi" | "register" | "forget" | "index") {
      let url = "";
      if (pathType === "xieyi") {
        url = "/views/sharexieyi-treaty/xieyi-details/index";
      }
      if (pathType === "register") {
        this.$store.commit('clearRegisters')
        url = "/views/register/index";
      }
      if (pathType === "forget") {
        url = "/views/forgotpassword/index";
      }

      if (pathType === "index") {
        url = "/pages/index/index";
      }
      Taro.navigateTo({
        url
      });
    }
  }
};
</script>
