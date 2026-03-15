/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-26 17:35:12
 * @Description: file content
 */
import "./index.scss";
import mixins from "../mixins";
import classNames from 'classnames';
export default {
  mixins: [mixins],
  props: {
    /** 标题*/
    title: String,
    /** 可见性*/
    visible: {
      type: Boolean,
      default: false
    },
    /** 点击取消回调*/
    onClose: {
      type: Function,
      default: function () {
        return function () { };
      }
    },
    /** 点击蒙层是否允许关闭*/
    maskClosable: {
      type: Boolean,
      default: true
    },
    /** 内容高度*/
    height: {
      type: String,
      default: '80vh'
    },
    className: {
      type: [Object, String],
      default: () => { },
    },
    showClose: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      state: {
        _visible: this.visible,
        _height: 180
      },
      isFirstSubmit: true
    };
  },
  mounted() {
    this.setState({
      _height: this.getCompany(this.height)
    });
  },
  watch: {
    visible(val) {
      console.log(val, 'visible')
      this.isFirstSubmit = true;
      if (val !== this.state._visible) {
        this.state._visible = val;
      }
    }
  },
  computed: {
    rootClassName() {
      const rootClassName = ['bm-popup']
      rootClassName.push(this.state._visible ? "bm-popup-active" : "bm-popup-cancel");
      if (this.loading) {
        rootClassName.push('bm-modal-icon')
      }
      return rootClassName
    },
    // containerStyle() {
    //   if (this.content || this.width) return { width: this.width || '70%' }
    //   return {}
    // },
  },
  methods: {
    classNames,
    // onClose() {
    //   if (this.maskClosable) {
    //     this.setState(
    //       {
    //         _visible: false
    //       },
    //       this.handleClose
    //     );
    //   }
    // },
    handleClose() {
      console.log('222')
      if (typeof this.onClose === "function") {
        this.onClose();
      }
    },
  }
};
