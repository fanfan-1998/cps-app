/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-18 11:52:16
 * @Description: file content
 */
import "./index.scss";
const eyeIcon = {
  show: require("../../assets/images/show-password@2x.png"),
  hide: require("../../assets/images/hide-password@2x.png")
  // show: "bm-password-show",
  // hide: "bm-password-hide"
};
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
    password: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      value: "",
      inputType: "password", // 密码输入框切换类型
      clickStatus: false, // 眼睛点击状态
      eyeIcon: eyeIcon.hide
    };
  },
  mounted() {
    this.value = this.password
  },
  methods: {
    handleChange(e) {
      this.value = e.detail.value;
      this.onChange(e);
    },
    // 密码可见性
    setVisibility() {
      this.clickStatus = !this.clickStatus;
      if (this.clickStatus) {
        this.eyeIcon = eyeIcon.show;
        this.inputType = "text";
      } else {
        this.eyeIcon = eyeIcon.hide;
        this.inputType = "password";
      }
    }
  }
};
