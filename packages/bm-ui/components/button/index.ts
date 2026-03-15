/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-18 18:02:32
 * @Description: file content
 */
import { CommonEvent } from '@tarojs/components/types/common'
import classNames from 'classnames';
import './index.scss';
export default {
  props: {
    /**
     * @description: 按钮类型
     * @param primary 
     * @param secondary
     */
    type: {
      type: String
    },
    /** 暂未开放*/
    loading: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    className: {
      type: [Object, String],
      default: () => { },
    },
    onClick: {
      type: Function,
      default: function () {
        return function () { }
      },
    }
  },
  data() {
    return {
    };
  },
  computed: {
    rootClassName() {
      const rootClassName = ['bm-button', 'bm-button-linear']
      if (this.loading) {
        rootClassName.push('bm-button-icon')
      }
      return rootClassName
    },
  },
  methods: {
    classNames,
    handelOnClick(event: CommonEvent): void {
      if (!this.disabled) {
        if (this.onClick) this.onClick(event);
      }
    }
  }
}
