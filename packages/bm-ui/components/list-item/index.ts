/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-13 18:19:34
 * @Description: file content
 */
import "./index.scss";
export default {
  props: {
    /** 左侧图标*/
    icon: {
      type: String,
      default: undefined
    },
    /** 下划线的类型 solid dashed*/
    lineType: {
      type: String,
      default: undefined
    },
    /** 右下划线的类型 solid dashed*/
    rightLineType: {
      type: String,
      default: undefined
    },
    /** 是否必填*/
    required: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {};
  },
  mounted() {
  }
};
