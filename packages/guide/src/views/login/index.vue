<!--
 * @Author: chenlei
 * @Date: 2021-07-23 10:32:41
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:52:45
 * @Description: 登录页面
-->

<template>
  <bm-layout>
    <view class="login">
      <view class="login-logo">
        <image
          class="logo"
          :src="imagesBaseUrl + '/crm-cps-logo-white.png'"
        />
      </view>
      <view class="login-body">
        <view class="bm-form">
          <view v-show="!isCode">
            <view class="form-item">
              <view class="form-item-label"> 手机号码 </view>
              <view class="form-item-control">
                <view class="form-item-control-input">
                  <input
                    type="number"
                    :maxlength="11"
                    placeholder="请输入手机号"
                    :value="phone"
                    @input="(e) => onChange('phone', e)"
                  />
                </view>
                <!-- <view class="form-item-explain" v-if="phone">
                <view class="form-item-explain-error">请输入手机号</view>
              </view> -->
              </view>
            </view>
            <view class="form-item">
              <view class="form-item-label"> 密码 </view>
              <view class="form-item-control">
                <view class="form-item-control-input">
                  <InputPassword :on-change="(e) => onChange('password', e)" />
                </view>
              </view>
            </view>
          </view>
          <view v-show="isCode">
            <InputCode :prames="{ phone }" :on-change="handleChangeCode" />
          </view>
          <view class="login-code">
            <view class="left" @tap="changeLogin">
              {{ isCode ? "密码登录" : "验证码登录" }}
            </view>
            <view v-show="!isCode" class="right" @tap="() => goPage('forget')">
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
          <!-- <view class="register-box">
            <bm-divider
              content="经销商注册"
              line-color="#DDDDDD"
              :on-click="() => goPage('register')"
            />
          </view> -->
        </view>
        <view class="xieyi-box" @tap="changeCheck">
          <view
            :class="checked ? 'tick-checked tick' : 'tick-default tick'"
          />
          <view class="login-text">
            <view class="text1"> 已阅读并同意 </view>
            <view class="text2" @tap.stop="() => goPage('xieyi')">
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
import { stringify, encrypt } from "../../utils/common";
import { login } from "../../api";
import "./index.scss";
const phoneReg = /^1[23456789]\d{9}$/;
export default {
  name: "Login",
  components: {
    InputPassword,
    InputCode,
  },
  data() {
    return {
      openId: null,
      phone: "",
      password: "",
      code: "", // 验证码
      isCode: false, // 是否验证码登录
      loading: false, // 提交按钮状态
      disabled: true, // 登录按钮可提交状态
      checked: false, // 是否勾选须知
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  created() {
    // this.getConfig();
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
          Taro.hideLoading()
          Taro.showToast({
            title: "请勾选协议",
            icon: "none",
            duration: 3000,
          });
          return;
        } else {
          const { phone, password, code } = this.$data;
          const par: any = {
            twpbmjhfxodboggf: phone,
            oictwizfeumvvukh: this.openId,
          };
          let api;
          if (this.isCode) {
            par.vfymxygsefoeapvk = code;
            api = login.LOGIN_VERIFICATION;
            const res: any = await request.post(api, par);
            if (res && res !== true) {
              if (res.lastLoginLog && Object.keys(res.lastLoginLog).length) {
                _this.setUserInfo(res);
              } else {
                Taro.navigateTo({
                  url: `/views/setpassword/index?${stringify(par)}`,
                });
              }
            }
          } else {
            // 密码登录
            Taro.showLoading({ title: "登录中..." });
            const par: any = {
              account: encrypt(phone),
              password: encrypt(password),
              type: 4,
            };
            api = login.LOGIN_PHONE;
            try {
              const res = await request.form(api, par, {}, "user_guide");
              Taro.hideLoading();
              if (res) {
                const { jwt: loginUserToken, identityType } = res;
                Taro.setStorageSync("userJwt", loginUserToken);
                Taro.setStorageSync("userType", identityType);
                _this.setUserInfo(res); // 更新用户信息并跳转至首页
              }
            } catch (err) {
              Taro.hideLoading()
              Taro.showToast({
                title: err.data.errorMsg,
                icon: "none",
                duration: 3000,
              })
            }
          }
        }
      }
    },
    setUserInfo(res) {
      // 校验是否为经销商账号
      // const isDealer = res.userType === "c"; // 终端terminal ，经销商c
      // if (isDealer) {
      this.$store.commit("login", { ...res, userPhone: this.phone });
      if (process.env.TARO_ENV === "weapp") {
        Taro.reLaunch({
          url: "/pages/index/index",
        });
      } else {
        window.location.replace(`${window.location.origin}/guide/index`);
      }
      // } else {
      //   Taro.showToast({
      //     title: "请登陆经销商账号",
      //     icon: "none",
      //     duration: 2000,
      //   });
      // }
    },
    // 跳转页面
    goPage(pathType: "xieyi" | "register" | "forget" | "index") {
      let url = "";
      if (pathType === "xieyi") {
        url = "/views/sharexieyi-treaty/xieyi-details/index";
        return;
      }
      if (pathType === "register") {
        this.$store.commit("clearRegisters");
        url = "/views/register/index";
      }
      if (pathType === "forget") {
        url = "/views/forgotpassword/index";
      }

      if (pathType === "index") {
        if (process.env.TARO_ENV === "weapp") {
          Taro.reLaunch({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/guide/index`);
        }
        return;
      }
      this.$taro.navigateTo({
        url,
      });
    },
  },
};
</script>
