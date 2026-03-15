<!--
 * @Author: 李洋
 * @Date: 2021-07-29 11:00:32
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-18 11:50:39
 * @Description: 设置密码
-->
<template>
  <bm-layout title="设置密码" :header="true">
    <view class="forgotpassword-box">
      <view class="forgotpassword">
        <view class="fp-body">
          <view class="fp-form bm-form">
            <bm-title title="请设置密码">
              <view class="form-item">
                <view class="form-item-label"> 密码 </view>
                <view class="form-item-control">
                  <view class="form-item-control-input">
                    <bm-input-password :on-change="handleChangePassword" />
                  </view>
                  <view class="form-item-explain">
                    <view class="form-item-explain-default">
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
              完成设置
            </view>
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import InputPassword from "@/components/input-password/index.vue";
import { login } from "@/api";
import request from "@/utils/request";
import { stringify, findValueByObj } from "@/utils/common";
import "./index.scss";
export default {
  components: {
    "bm-input-password": InputPassword,
  },

  data() {
    return {
      password: null,
      disabled: true, // 按钮可操作性
      params: {}, // url参数
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.params = params;
  },
  mounted() {},
  methods: {
    check() {
      const isPassword = this.password && this.password.length >= 6;
      if (isPassword) {
        this.disabled = false;
      } else {
        this.disabled = true;
      }
    },
    handleChangePassword(e) {
      this.password = e.target.value;
      this.check();
    },
    async submit() {
      if (!this.disabled) {
        const { twpbmjhfxodboggf, vfymxygsefoeapvk } = this.params;
        // const par = {
        //   twpbmjhfxodboggf,
        //   vfymxygsefoeapvk,
        //   penijmgsbybkfjvr: this.password,
        // };
        const par = {
          phoneCode: twpbmjhfxodboggf,
          password: this.password,
        };
        const res = await request.post(login.LOGIN_SETPASS, par, {
          header: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        });
        if (res) {
          Taro.setStorageSync("userInfo", res);
          // Taro.redirectTo({
          //   url: "/pages/index/index",
          // });
          if (process.env.TARO_ENV === "weapp") {
            Taro.redirectTo({
              url: "/pages/index/index",
            });
          } else {
            window.location.replace(`${window.location.origin}/terminal/index`);
          }
        }
      }
    },
  },
};
</script>
