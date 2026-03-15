/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:52:27
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import mixins from "../../mixins";
import { login } from "../../../../api";
import request from "../../../../utils/request";
import { getBaseUrl } from "@/utils/common";
import {selectAddress} from '../../../../utils/common'
import "./index.scss";
import CustomModal from "../../../../components/custom-modal/index.vue";
export default {
  mixins: [mixins],
  components: {CustomModal},
  props: {
    onChange: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    prames: {
      type: Object,
      default: {}
    },
    rule: {
      type: Array,
      default: []
    }
  },
  data() {
    return {
      second: 0,
      customModalShow: false, // 下拉弹窗
      modalData: [], // 下拉数据
      modalOption: {}, // 下拉配置
      parentCode: '', // 渠道code 查询下级渠道使用
      rules: this.rule,
      // phone: null,
      // code: null,
      uploadIcon: require('../../../../assets/images/upload-img@2x.png'),
      uploadUrl: getBaseUrl() + "/crm-venus/v1/venus/files/fileUpload/1",
      inputCursor: [3]
    };
  },
  mounted() {
    this.onChange && this.onChange(this.rules);
    console.log(this.rules);
  },
  methods: {
    getString(string, num = 3) {
      if(string && string.length > num) {
        return string.slice(0, num) + '...'
      }
      return string || '-';
    },

    /**
     * 打开下拉弹窗前
     * @param option
     */
    beforeOpenModal(option) {
      this.customModalShow = true
      this.modalOption = option
      this.modalData = option.props.dataSource
    },

    /**
     * 关闭弹窗
     */
    closeModal() {
      this.customModalShow = false
    },

    /**
     * 确认选择弹窗
     * @param data
     */
    confirmSubmit(data) {
      console.log(this.modalOption);
      const codes = ["primaryChannel", "secondaryChannel", "tertiaryChannel"]
      if(codes.includes(this.modalOption.field)) {
        this.modalOption.value = {
          [this.modalOption.field]: data[this.modalOption.props.option.value],
          [this.modalOption.field + 'Name']: data[this.modalOption.props.option.label]
        }
        this.modalOption.label = data[this.modalOption.props.option.label]
        console.log('modalOption', this.modalOption);

        if(this.modalOption.subordinate) {
          this.rules.forEach(i => {
            i.rule.forEach(k => {
              console.log('k',k);
              if(this.modalOption.subordinate.includes(k.field)) {
                console.log('itemRule', k)
                k.value = ""
                k.label = ""
              }
            })
          })
        }

        console.log('rules',  this.rules);
        if(this.modalOption.field !== "tertiaryChannel") {
          this.getChannel(this.modalOption.value[this.modalOption.field], this.modalOption.field)
        }

      }
    },

    /**
     * 获取渠道
     */
    async getChannel(parentCode, name) {
      Taro.showLoading()
      const res = await request.get(
        "/crm-mdm/v1/terminalChannel/lazyTree/findAllStruTree",
        {parentCode}
      );
      const rule = this.rules[0].rule
      rule.map((i, index) => {
        console.log(i);
        if(i.field === name) {
          console.log(name);
          rule[index + 1].props.dataSource = res
        }
      })
      Taro.hideLoading();
      console.log(rule);
    },

    handleChange(prames) {
      const { item, ruleIndex, event, index } = prames;
      // const _event = event.target ? event.target.value : event;
      // let obj: any = { [item.field]: _event,}
      console.log(document.getElementsByClassName('control'), event);

      if(item.type === 'picker') {
        const dataSource = item.props?.dataSource || [];
        const index = Number(event.detail.value) || 0;
        item.value = dataSource[index] || ""
        // obj.channel =
      } else if (item.type === 'imagePicker') {
        item.value = event
      } else {
        item.value = event.target ? event.target.value : event
        this.inputCursor[index] = event.detail.cursor;
      }
      // this.$store.commit("setRegisters", obj);
      // this.rules.forEach((ruleItem, index) => {
      //   if (index === ruleIndex) {
      //     ruleItem.rule.forEach(v => {
      //       if (v.field === item.field) {
      //         v.value = event.target ? event.target.value : event;
      //       }
      //       return { ...v };
      //     });
      //   }
      //   return { ...ruleItem };
      // });
      this.onChange && this.onChange(this.rules);
    },
    getCode() {
      this.onCode({phone: this.app?.registers?.contactPersonPhone});
    },
    async goPage(item) {
      if (process.env.TARO_ENV === "weapp") {
        const data = await selectAddress()
        item.value = data.address
        Taro.setStorageSync('registerTerminalAddress',data)
        this.$store.commit("setRegisters", {
          ...data,
          poiPlace: data.address
        });
      } else {
        Taro.navigateTo({
          url: "/views/location/index",
        });
      }
    },

    /**
     * 获取验证码
     */
    async getAuthCode() {
      const phone = this.rules[1].rule[1].value
      if (phone && phone != "") {
        // 校验电话号码
        const phoneReg = /^1[23456789]\d{9}$/;
        if (phoneReg.test(this.rules[1].rule[1].value)) {
          const url = `${login.SEND_CODE_SMS}?phone=${phone}&smsType=60&type=terminal`
          await request.post(url)
          Taro.showToast({
            title: "验证码发送成功！",
            icon: "none",
            duration: 3000
          });
          this.countDown()
        } else {
          Taro.showToast({
            title: "请输入正确的手机号！",
            icon: "none",
            duration: 3000
          });
        }
      } else {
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
      this.second = 59
      let second = _this.second;
      var timer = setInterval(() => {
        //注意箭头函数！！
        second--;
        _this.second = second;
        if (second < 0) {
          _this.hasCode = false;
          _this.second = 0;
          clearInterval(timer);
        }
      }, 1000);
    },

    getPhoneNumber(e, item) {
      Taro.showLoading({ title: "获取中..." });
      const {detail} = e;
      const {errMsg, code} = detail;
      console.log(`getPhoneNumber =>`,errMsg,code)
      if (errMsg === 'getPhoneNumber:ok') {
        const data = {
          checkCode: code,
          identityType: 'terminal'
        }
        request.get(login.WECHAT_GET_USER_PHONE, data).then(response => {
          Taro.hideLoading()
          if (response) {
            item.value = response.userPhoneNumber
          }
        })
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: "您拒绝了获取联系方式",
          icon: "none",
          duration: 3000,
        });
      }
    }
  }
};
