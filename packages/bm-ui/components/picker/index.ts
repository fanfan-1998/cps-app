/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-24 16:38:44
 * @Description: file content
 */
import { CommonEvent } from '@tarojs/components/types/common'
import classNames from 'classnames';
import './index.scss';

const SIZE_CLASS = {
  normal: 'normal',
  small: 'small',
}

const TYPE_CLASS = {
  primary: 'primary',
  secondary: 'secondary',
}

export default {
  props: {
    props: {
      type: Object,
      default: () => {}
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    value: {
      type: String,
      default: () => ''
    },
    className: {
      type: [Object, String],
      default: () => {},
    },
    customStyle: {
      type: [Object, String],
      default: () => {},
    },
    onChange: {
      type: Function,
      default: function () {
        return function () {}
      },
    }
  },
  computed: {
    rootClassName() {
      return ['bm-picker']
    },
    classObject() {
      const { size, circle, type, full } = this
      return {
        [`bm-picker--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
        [`bm-picker--${type}`]: TYPE_CLASS[type],
        'bm-picker--circle': circle,
        'bm-picker--full': full,
      }
    }
  },
  created() {
    if(this.value !== "") {
      this.formatStr = this.value;
    }
  },
  data() {
    return {
      formatStr: '',
    }
  },
  methods: {
    classNames,
    handleChange(event: CommonEvent): void {
      if (!this.disabled) {
        let { value } = event.detail;
        this.formatStr = value;
        this.onChange && this.onChange(event.detail)
      }
    },

  }
}
