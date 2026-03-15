/*
 * @Author: chenlei
 * @Date: 2021-08-07 09:28:47
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-09 15:41:48
 * @Description:
 */
import './index.scss';
import classNames from 'classnames';
import { CommonEvent } from '@tarojs/components/types/common'

const SIZE_CLASS = {
  normal: 'normal',
  small: 'small',
}

const TYPE_CLASS = {
  primary: 'primary',
  secondary: 'secondary',
}

export interface RadioButtonOption<T> {
  /**
   * 选项标识符，必须保证唯一
   */
  value: T
  /**
   * 选项标题
   */
  label: string
  /**
   * 选项描述，显示在标题下方的文字
   */
  desc?: string
  /**
   * 是否禁止点击
   * @default false
   */
  disabled?: boolean
}

export default {
  props: {
    size: {
      type: String,
      default: 'normal',
    },
    type: {
      type: String,
      default: undefined,
    },
    circle: {
      type: Boolean,
      default: false,
    },
    full: {
      type: Boolean,
      default: false,
    },
    /** 类似tab,呈现方式 */
    underline: {
      type: Boolean,
      default: false,
    },
    /** 单个按钮呈现 */
    button: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    customStyle: {
      type: [Object, String],
      default: () => {},
    },
    className: {
      type: [Object, String],
      default: () => {},
    },
    onChange: {
      type: Function,
      default: function () {
        return function () {}
      },
    },
    value: {
      type: [Number, String],
      default: () => ""
    },
    options: {
      type: Array,
      default: function () {
        return []
      },
    }
  },
  computed: {
    rootClassName() {
      return ['bm-radio-button-group']
    },
    classObject() {
      const { size, circle, type, full, underline, button } = this
      return {
        [`bm-radio-button-group--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
        [`bm-radio-button-group--${type}`]: TYPE_CLASS[type],
        'bm-radio-button-group--circle': circle,
        'bm-radio-button-group--full': full,
        'bm-radio-button-group--underline': underline,
        'bm-radio-button-group--button': button,
        "bm-radio-button-group--one": this.options && this.options.length === 1
      }
    }
  },
  methods: {
    classNames,
    getOptionCls(option) {
      const { size, circle, type, full } = this
      const { disabled, value } = option;
      return classNames({
        'bm-radio-button': true,
        [`bm-radio-button--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
        'bm-radio-button--disabled': disabled,
        [`bm-radio-button--${type}`]: TYPE_CLASS[type],
        'bm-radio-button--circle': circle,
        'bm-radio-button--full': full,
        'bm-radio-button--active': this.value === value
      })
    },
    handleClick(option: RadioButtonOption<any>, event: CommonEvent): void {
      if (option.disabled) return
      if (this.onChange) {
        this.onChange(option.value, option, event);
      }
    },
  },

}
