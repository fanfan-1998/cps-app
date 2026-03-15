/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-14 17:11:05
 * @Description: file content
 */
import './index.scss';
export default {
  props: {
    title: {
      type: String,
      default: '标题',
    },
    onClick: {
      type: Function,
      default: function () {
        return function () { };
      }
    }
  },
  mounted() {
  },
  methods: {
    handleClick() {
      this.onClick && this.onClick()
    }
  }
}
