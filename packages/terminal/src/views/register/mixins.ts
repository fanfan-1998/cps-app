/*
 * @Author: 李洋
 * @Date: 2021-08-11 17:57:38
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:52:29
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import { mapState } from 'vuex'
export default {
  data() {
    return {
      hasCode: false, // 有验证码
      second: 59 //验证码倒计时
    };
  },
  computed: mapState([
    'app'
  ]),
  methods: {
    // 获取必填状态
    getRequired({ item }) {
      return item.validate && item.validate[0]?.required;
    },
    // 获取验证码
    async onCode({ phone }) {
      const _this = this;
      if (phone && phone != "") {
        // 校验电话号码
        const phoneReg = /^1[23456789]\d{9}$/;
        if (phoneReg.test(phone)) {
          // TODO校验手机号是否存在于终端列表
          const res = await request.post(`${login.REGISTER_VCODE}?phoneCode=${phone}`);
          console.log("校验电话号码", res);
          if (res) {
            _this.hasCode = true;
            _this.countDown();
          } else {
            // Taro.showModal({
            //   title: "未注册",
            //   content: "您好，登录手机号未注册，请更换登录手机号",
            //   showCancel: false,
            //   confirmColor: "#0E5DC3",
            //   success(res) {
            //     if (res.confirm) {
            //       _this.success = false;
            //       _this.returnData();
            //     }
            //   }
            // });
          }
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
    },
    // 倒计时
    countDown() {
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
    },
    // 获取表单提交数据
    getSubmitData(rules: any[]) {
      const _rules = Object.keys(rules).length ? rules : [];
      const submitData: any = {};
      let ruleItem: any;
      let status = false;
      _rules.forEach(element => {
        if (element.rule && Array.isArray(element.rule)) {
          submitData[element.name || new Date().getTime()] = {};
          element.rule.forEach(v => {
            submitData[element.name][v.field || new Date().getTime()] = this.app.registers[v.field];
            const { required, message } = v.validate[0] || {};
            if (required) {
              if ([undefined, null, ""].includes(this.app.registers[v.field])) {
                if (!status) ruleItem = {...v, message };
                status = true;
              } else {
                // 遍历validate校验规则
                v.validate.forEach(valItem => {
                  if (
                    valItem.pattern &&
                    valItem.pattern !== "" &&
                    !valItem.pattern.test(this.app.registers[v.field])
                  ) {
                    if (!status) ruleItem = {...v, message: valItem.message};
                    status = true;
                  }
                });
              }
            }
          });
        } else {
          submitData[element.field || new Date().getTime()] = element.value;
        }
      });
      if(ruleItem) {
        const { props, message } = ruleItem; // 当前控件对象校验
        console.log("当前控件对象校验>>>>>", ruleItem);
        Taro.hideLoading()
        Taro.showToast({
          title: message || props?.placeholder,
          icon: "none",
          duration: 3000
        });
        return false;
      }
      return true;
    }
  }
};
