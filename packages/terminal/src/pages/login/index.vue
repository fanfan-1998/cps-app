<!--
 * @Author: chenlei
 * @Date: 2021-07-23 10:32:41
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:56:47
 * @Description: 登录页面
-->

<template>
  <bm-layout>
    <view class="login">
      <view
        class="login-logo"
        :style="{
          backgroundImage: 'url(' + srcImgUrl + ')',
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }"
      >
        <!-- <image
          class="logo"
          :src="imagesBaseUrl + '/crm-cps-logo-white.png'"
        /> -->
      </view>
      <view class="login-body">
        <view class="bm-form">
          <view v-show="!isCode">
            <view class="form-item">
              <view class="form-item-label"> 手机号码</view>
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
              <view class="form-item-label"> 密码</view>
              <view class="form-item-control">
                <view class="form-item-control-input">
                  <InputPassword :password="password" :on-change="(e) => onChange('password', e)"/>
                </view>
              </view>
            </view>
          </view>
          <view v-show="isCode">
            <InputCode :prames="{ phone }" :on-change="handleChangeCode"/>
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
          <view class="register-box">
            <bm-divider
              content="终端注册"
              line-color="#DDDDDD"
              :on-click="() => goPage('register')"
            />
          </view>
        </view>
        <view class="xieyi-box" @tap="changeCheck">
          <view :class="checked ? 'tick-checked tick' : 'tick-default tick'"/>
          <view class="login-text">
            <view class="text1"> 已阅读并同意</view>
            <view class="text2" @tap.stop="() => goPage('xieyi')">
              《用户隐私协议》
            </view>
          </view>
        </view>
      </view>
    </view>
    <bm-popup
      :onClose="() => (showTerminalBox = false)"
      height="50vh"
      :visible="showTerminalBox"
    >
      <view style="color: #797979; margin-bottom: 10px"
      >选择需要登录的终端
      </view
      >
      <scroll-view
        :scroll-y="true"
        scroll-with-animation
        style="height: 40vh"
        :scroll-top="0"
        :lower-threshold="50"
        :upper-threshold="50"
      >
        <view
          class="item-terminal-box"
          v-for="(i, index) in terminalList"
          :key="i.terminalCode || index"
          @tap="goHomepage(i)"
        >
          <view>
            <view class="item-head">{{ i.terminalName }}</view>
            <view>{{ i.terminalCode }}</view>
          </view>
          <view>
            <view class="button-sxg">选择</view>
          </view>
        </view>
      </scroll-view>
    </bm-popup>
  </bm-layout>
</template>
<script>
  import Taro from "@tarojs/taro";
  import InputPassword from "@/components/input-password/index.vue";
  import InputCode from "@/components/input-code/index.vue";
  import request from "@/utils/request";
  import {
    stringify,
    checkTerminal,
    encrypt,
    decrypt,
    getWxCode,
  } from "@/utils/common";
  import {login} from "@/api";
  import "./index.scss";
  import getBaseUrl from "../../../../util/config";

  const url = getBaseUrl();
  const phoneReg = /^1[23456789]\d{9}$/;
  export default {
    name: "Login",
    components: {
      InputPassword,
      InputCode,
    },
    data() {
      return {
        openId: "",
        phone: "",
        password: "",
        code: "", // 验证码
        isCode: false, // 是否验证码登录
        loading: false, // 提交按钮状态
        disabled: true, // 登录按钮可提交状态
        checked: false, // 是否勾选须知
        // srcImgUrl: require('../../assets/images/login/logo.png')
        imagesBaseUrl: process.env.IMAGES_BASE_URL,
        showTerminalBox: false, // 显示终端列表
        terminalList: [], // 终端列表
        srcImgUrl: `${url}/resources/cps/img-1.png`,
        openRequest: true,
      };
    },
    created() {
      this.$store.commit("outLogin");
      Taro.removeStorageSync("userJwt");
      Taro.removeStorageSync("userInfo");
      const userLogin = Taro.getStorageSync("userLogin")
      if(userLogin) {
        this.phone = userLogin.phone || ''
        this.password = userLogin.password || ''
        this.disabled = false;
      }

      // this.getConfig();
    },
    mounted() {
    },
    methods: {
      /**
       * 获取logo图片配置
       */
      // async getConfig() {
      //   const par: any = {
      //     dataType: "1",
      //   };
      //   let api;
      //   api = login.CONFIG;
      //   const res: any = await request.get(api, par);
      //   if (res && res !== true) {
      //     console.log(res);
      //     if (res.cpsAppletsLogoUrl) {
      //       this.srcImgUrl = res.systemMenuLogoUrl;
      //     }
      //   }
      // },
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
          this.phone = value && /^[0-9]*$/.test(value) ? value : "";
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
          // 检查登录按钮是否可提交
          if (!this.checked) {
            // 检查用户是否已勾选用户协议
            Taro.hideLoading();
            Taro.showToast({
              title: "请勾选协议",
              icon: "none",
              duration: 3000,
            });
            return;
          } else {
            Taro.showLoading({
              title: "登录中",
              mask: true,
            });
            this.$store.commit("outLogin"); // 清空用户之前的登录状态
            const {phone, password, code} = this.$data;
            const par = {
              account: encrypt(phone), // AES256加密,
            };
            // let api;
            if (this.isCode) {
              // 验证码登录
              par.smsVerificationCode = code; // 验证码
              par.type = 5;
              // api = login.LOGIN_VERIFICATION; // 对应 API 接口
              // const res: any = await request.post(api, par); // 发送请求，获取返回结果
              // if (res && res !== true) {
              //   // 检查返回结果是否合法
              //   const regRes = await checkTerminal(res.terminalVoList); // 检查是否存在绑定设备
              //   if (
              //     (res.lastLoginLog && Object.keys(res.lastLoginLog).length) ||
              //     !regRes
              //   ) {
              //     _this.setUserInfo(res); // 更新用户信息并跳转至首页
              //   } else {
              //     Taro.navigateTo({
              //       // 跳转至设置密码页面
              //       url: `/views/setpassword/index?${stringify(par)}`,
              //     });
              //   }
              // }
            } else {
              // 密码登录
              par.password = encrypt(password); // AES256加密
              par.type = 4;
              // const formData = par;

              // try {
              //   const res = await request.form(
              //     login.LOGIN_PHONE,
              //     formData,
              //     {},
              //     "terminal"
              //   );

              //   // 发送请求，获取返回结果
              //   console.log(res, "登录请求的res");

              //   if (res) {
              //     const { jwt: loginUserToken, identityType } = res;
              //     Taro.setStorageSync("userJwt", loginUserToken);
              //     Taro.setStorageSync("userType", identityType);
              //     // 获取终端列表
              //     request
              //       .get(login.GET_TERMINAL_LIST, { userName: res.account })
              //       .then((terminalList) => {
              //         if (terminalList) {
              //           Taro.setStorageSync(
              //             "terminalList",
              //             terminalList.terminalList || []
              //           );
              //         }
              //         _this.setUserInfo(res); // 更新用户信息并跳转至首页
              //         Taro.hideLoading();
              //       });
              //   }
              // } catch (err) {
              //   Taro.showToast({
              //     title: err.data.errorMsg,
              //     icon: "none",
              //     duration: 2000,
              //   });
              // }
            }

            getWxCode()
              .then((code) => {
                if (code) {
                  return request.form(
                    login.LOGIN_PHONE,
                    {
                      ...par,
                      checkCode: code,
                    },
                    {},
                    "terminal"
                  );
                }
              })
              .then((res) => {
                // 发送请求，获取返回结果
                if (res) {
                  const {jwt: loginUserToken, identityType} = res;
                  Taro.setStorageSync("userJwt", loginUserToken);
                  Taro.setStorageSync("userType", identityType);
                  return Promise.all([request.get(login.GET_TERMINAL_LIST, {
                    userName: res.account,
                    shareBenefits: true
                  }), Promise.resolve(res)])
                }
              }).then(([terminalList, res]) => {

              _this.getUserTerminalList()
              _this.setUserInfo(res); // 更新用户信息并跳转至首页
            }).catch((err) => {

              Taro.showToast({
                title: err.data.errorMsg,
                icon: "none",
                duration: 3000,
              });
              setTimeout(() => {
                Taro.hideLoading()
              }, 2000)
            }).finally(() => {
              // setTimeout(() => {
              // Taro.hideLoading()
              // }, 2000)
            })

          }
        }
      },

      /**
       * 获取终端列表
       */
      async getUserTerminalList() {
        console.log('vime-1113:')
        Taro.showLoading({title: "获取终端..."})
        await request.get(
          "/crm-mdm/v1/terminalUser/terminalUser/findByUserPhone",
          {
            userPhone: this.phone,
          }
        ).then(res => {
          console.log('vime-终端列表：', res)
          if (res.terminalList) {
            this.terminalList = res.terminalList;
            Taro.setStorageSync("terminalList", res.terminalList || []);
            Taro.setStorageSync("terminalUserInfo", res);
            // 只有一个中断时默认选择
            if (res.terminalList.length === 1) {
              Taro.showLoading({title: "加载中..."})
              this.goHomepage(res.terminalList[0])
            } else {
              Taro.hideLoading()
              this.showTerminalBox = true;
            }
          } else {
            Taro.showToast({title: "当前账号无关联终端", icon: "none", duration: 3000,});
          }
        }, err => {
          Taro.showToast({title: "当前账号无关联终端", icon: "none", duration: 3000,});
        })
        console.log('vime-1114:')

      },

      /**
       * 选择终端并跳转首页
       */
      async goHomepage(e) {
        // this.$store.commit("setTerminalVoItem", e)
        // Taro.reLaunch({
        //   url: "/pages/index/index",
        // });
        Taro.showLoading({title: "加载中..."})
        if (!this.openRequest) return;
        this.openRequest = false;
        // try {
        await request.post(
          `/crm-cps-mobile/v1/mobile/personalCenter/changeTerminal?terminalCode=${e.terminalCode}`,
          {terminalCode: e.terminalCode}
        ).then(res => {
          Taro.setStorageSync("terminalVoItem", e);
          Taro.showToast({
            title: "切换成功",
            icon: "none",
            // duration: 3000,
          });
          Taro.showLoading({title: "获取登录信息..."})
          this.reFresh(e);
        }, err => {
          this.showTerminalBox = false;
          setTimeout(() => {
            this.openRequest = true;
          }, 200)
        })

        // } finally {
        //   this.showTerminalBox = false;
        //   setTimeout(() => {
        //     this.openRequest = true;
        //   }, 200)
        // }
      },

      /**
       * 更新用户信息
       * @param terminal
       * @returns {Promise<void>}
       */
      async reFresh(terminal) {
        const _this = this;
        wx.login({
          async success(res) {
            const {code} = res;
            Taro.showLoading({title: "获取登录信息..."})
            const userInfo = await request.form(
              login.LOGIN_PHONE,
              {type: 7, checkCode: code},
              {},
              "terminal"
            );
            const {jwt: loginUserToken, identityType} = userInfo;
            Taro.setStorageSync("userJwt", loginUserToken);
            Taro.setStorageSync("userType", identityType);
            Taro.setStorageSync("userInfo", userInfo);
            Taro.setStorageSync("terminalVoItem", terminal);
            await _this.getCurUserPositionDetail(userInfo.account)
            Taro.hideLoading()
            Taro.switchTab({
              url: "/pages/index/index",
            });
          },
        });
      },

      async getCurUserPositionDetail(account) {
        const res = await request.get("/crm-mdm/v1/adminWeb/userDetail/findDetailByLoginUser", {userNames: account})
        Taro.setStorageSync("userPositionInfo", res);
      },
      setUserInfo(res) {
        // 校验是否为终端账号
        // const isTerminal = res.userType === "terminal"; // 终端terminal ，经销商c
        // if (isTerminal) {
        this.$store.commit("login", {...res, userPhone: this.phone});
        if (process.env.TARO_ENV === "weapp") {
          // this.goHomepage()
        } else {
          window.location.replace(`${window.location.origin}/terminal/index`);
        }
        // } else {
        //   Taro.showToast({
        //     title: "请登陆终端账号",
        //     icon: "none",
        //     duration: 2000,
        //   });
        // }
      },
      // 跳转页面
      goPage(pathType) {
        let url = "";
        if (pathType === "xieyi") {
          url = "/views/useragreement/index";
        }
        if (pathType === "register") {
          this.$store.commit("clearRegisters");
          url = "/views/register/page/registerTerminal/index";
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
            window.location.replace(`${window.location.origin}/terminal/index`);
          }
          return;
        }
        Taro.navigateTo({
          url,
        });
      },
    },
  };
</script>
