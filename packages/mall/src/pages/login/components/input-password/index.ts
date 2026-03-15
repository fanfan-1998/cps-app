/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-02 16:55:32
 * @Description: file content
 */
import "./index.scss";
const eyeIcon = {
  show: require("../../../../assets/images/show-password@2x.png"),
  hide: require("../../../../assets/images/hide-password@2x.png")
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
    }
  },
  data() {
    return {
      value: null,
      inputType: "password", // 密码输入框切换类型
      clickStatus: false, // 眼睛点击状态
      eyeIcon: eyeIcon.hide
    };
  },
  mounted() {},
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
