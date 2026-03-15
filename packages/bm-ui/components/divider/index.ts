/*
 * @Author: liyang
 * @Date: 2021-09-02 17:29:51
 * @LastEditTime: 2021-09-02 17:51:39
 * @LastEditors: Please set LastEditors
 * @Description: BmDivider组件
 * @FilePath: /cps-h5/packages/bm-ui/components/divider/index.ts
 */
import classNames from 'classnames'
import { mergeStyle, pxTransform } from '../utils/common'

export default {
  name: 'BmDivider',
  props: {
    content: {
      type: String,
      default: '',
    },
    height: {
      type: [Number, String],
      default: 0,
    },
    fontColor: {
      type: String,
      default: '',
    },
    customStyle: {
      type: String,
      default: '',
    },
    fontSize: {
      type: [Number, String],
      default: 0,
    },
    lineColor: {
      type: String,
      default: '',
    },
    className: {
      type: [Object, String],
      default: () => {},
    },
    /** 文字点击事件*/    
    onClick: {
      type: Function,
      default: null,
    }
  },
  computed: {
    rootStyle() {
      return {
        height: this.height ? `${pxTransform(Number(this.height))}` : '',
      }
    },
    fontStyle() {
      return {
        color: this.fontColor,
        'font-size': this.fontSize
          ? `${pxTransform(Number(this.fontSize))}`
          : '',
      }
    },
    lineStyle() {
      return {
        backgroundColor: this.lineColor,
      }
    }
  },
  methods: {
    mergeStyle,
    classNames,
    handleClick() {
      if(typeof this.onClick === 'function') this.onClick();
    }
  },
}
