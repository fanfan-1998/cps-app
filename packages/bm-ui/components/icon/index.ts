/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-11 16:21:20
 * @Description: file content
 */
import { CommonEvent } from '@tarojs/components/types/common'
import classNames from 'classnames';
import './index.scss';
export default {
  props: {
    type: {
      type: String
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    className: {
      type: [Object, String],
      default: () => {},
    },
    customStyle: {
      type: [Object, String],
      default: () => {},
    },
    onClick: {
      type: Function,
      default: function () {
        return function () {}
      },
    }
  },
  computed: {
    icon() {
      return classNames(['iconfont','bm-icon', this.type], this.classNames)
    }
  },
  methods: {
    handelOnClick(event: CommonEvent): void {
      if (!this.disabled) {
        this.onClick && this.onClick(event)
      }
    }
  }
}
