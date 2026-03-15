/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-13 09:51:23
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
    /** 确认按钮文字*/
    okText: {
      type: String,
      default: "确定"
    },
    /** 取消按钮文字*/
    cancelText: {
      type: String,
      default: "取消"
    },
    /** 是否展示取消按钮*/
    isCancelText: {
      type: Boolean,
      default: true
    },
    /** 是否自定义底部*/
    footer: {
      type: Boolean,
      default: undefined
    },
    /** 点击取消回调*/
    onCancel: {
      type: Function,
      default: function () {
        return function () { };
      }
    },
    /** 点击确定回调*/
    onOk: {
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
    /** 是否显示底部的关闭按钮*/
    closable: {
      type: Boolean,
      default: true
    },
    /** 内容高度*/
    height: {
      type: Number,
      default: 180
    },
    /** 弹窗宽度百分比*/
    width: {
      type: String,
      default: undefined
    },
    /** 文本内容*/
    content: {
      type: String,
      default: undefined
    },
    /** 暂未开放*/
    loading: {
      type: Boolean,
      default: false,
    },
    className: {
      type: [Object, String],
      default: () => { },
    },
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
    console.log(this.isCancelText)
  },
  watch: {
    visible(val) {
      this.isFirstSubmit = true;
      if (val !== this.state._visible) {
        this.state._visible = val;
      }
    }
  },
  computed: {
    rootClassName() {
      const rootClassName = ['bm-modal']
      rootClassName.push(this.state._visible ? "bm-modal-active" : "bm-modal-cancel");
      if (this.loading) {
        rootClassName.push('bm-modal-icon')
      }
      return rootClassName
    },
    containerStyle() {
      if (this.content || this.width) return { width: this.width || '70%' }
      return {}
    },
  },
  methods: {
    classNames,
    onClose() {
      if (this.maskClosable) {
        this.setState(
          {
            _visible: false
          },
          this.handleClose
        );
      }
    },
    handleClose() {
      if (typeof this.onCancel === "function") {
        this.onCancel("close");
      }
    },
    handleOk() {
      if (this.onOk && this.isFirstSubmit) this.onOk();
    },
    handleCancel() {
      if (typeof this.onCancel === "function") {
        this.onCancel("cancel");
      }
    }
  }
};
