/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-11 11:48:09
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import "./index.scss";
const phoneReg = /^1[23456789]\d{9}$/;
export default {
  props: {
    type: {
      type: String,
      default: "phone"
    },
    onChange: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    /** 发送验证码api*/
    api: {
      type: String,
      default: login.LOGIN_VCODE_GET
    },
    prames: {
      type: Object,
      default: () => {
        return {
          phone: "",
          disabled: false // 手机号是否可输入
        }
      }
    }
  },
  data() {
    return {
      phone: this.prames?.phone,
      code: "",
      hasCode: false, // 有验证码
      second: 59, //验证码倒计时
      codeDisabled: true
    };
  },
  watch: {
    prames(val) {
      this.phone = val.phone;
      if(this.phone) this.phoneReg();
    }
  },
  mounted() {

  },
  methods: {
    handleChange(type, e) {
      const value = e.target.value;

      this.$data[type] = value;
      if (type === "phone") {
        this.phone = value && /^[0-9]*$/.test(value) ? value : "";
      }
      this.onChange({ phone: this.phone, code: this.code });
      if (type === "phone") this.phoneReg();
    },
    // 校验电话号码
    phoneReg() {
      if (phoneReg.test(this.phone)) {
        this.codeDisabled = false;
      } else {
        this.codeDisabled = true;
      }
    },
    // 获取验证码
    async getCode() {
      const _this = this;
      const phone = this.phone;
      if (!this.codeDisabled) {
        if (phone && phone != "") {
          // 校验电话号码
          const phoneReg = /^1[23456789]\d{9}$/;
          if (phoneReg.test(phone)) {
            // TODO校验手机号是否存在于终端列表
            const result = await request.post(`${login.SEND_CODE_SMS}?phone=${phone}&type=terminal&smsType=80`);
            console.log(result);
            this.$emit("getPhoneTestId", result);
            // 发送验证码
            // const res = await request.post(`/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendPhoneNormalSmsCode?phone=${phone}&type=terminal`);
            // console.log("校验电话号码", res);
            _this.hasCode = true;
            _this.countDown();
          } else {
            Taro.hideLoading()
            Taro.showToast({
              title: "请输入正确的手机号！",
              icon: "none",
              duration: 3000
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
      }
    },
    // 倒计时
    countDown: function() {
      let _this = this;
      let second = _this.second;
      var timer = setInterval(() => {
        //注意箭头函数！！
        second--;
        _this.second = second;
        if (second < 0) {
          _this.hasCode = false;
          _this.second = 59;
          clearInterval(timer);
        }
      }, 1000);
    }
  }
};
