/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 16:35:34
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import mixins from "../mixins";
import classNames from "classnames";
import "./index.scss";
export default {
  name: "Layout",
  mixins: [mixins],
  props: {
    title: {
      type: String,
      default: "标题",
    },
    isBgColor: {
      type: Boolean,
      default: true,
    },
    bgColor: {
      type: String,
      default: "#ffffff",
    },
    className: {
      type: [Object, String],
      default: () => {},
    },
    color: {
      type: String,
      default: "#000000",
    },
    header: {
      type: Boolean,
      default: false,
    },
    /** 返回按钮可见性*/
    visible: {
      type: Boolean,
      default: true,
    },
    /** 返回按钮事件*/
    onBack: {
      type: Function,
      default: null,
    },
    /** 必须设置头部*/
    isHeader: {
      type: Boolean,
      default: false,
    },
    /** 页面高度设置 **/
    pageHeight: {
      type: Boolean,
      default: false,
    },
    /** 是否需要底部安全区域 **/
    safeArea: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      style: { height: "", paddingTop: "", boxSizing: "border-box" },
      barHeight: "",
      marginTop: "",
      bottomSafeHeight: 0,
    };
  },
  computed: {
    isShow() {
      return (this.header && this.isSetHeader()) || this.isHeader;
    },
  },
  mounted() {
    Taro.getSystemInfo({
      success: (res) => {
        const { windowHeight, statusBarHeight, safeArea, screenHeight } = res;
        this.style.height = this.pageHeight ? "" : windowHeight + "px";
        this.barHeight = 44 + statusBarHeight + "px";
        this.marginTop = statusBarHeight + "px";
        if (this.header || this.isHeader)
          this.style.paddingTop = this.isSetHeader() ? this.barHeight : 0;
        if (process.env.TARO_ENV === "weapp") {
          if (safeArea) {
            const { bottom } = safeArea;
            if (screenHeight && bottom) {
              this.bottomSafeHeight = screenHeight - bottom;
            } else {
              this.bottomSafeHeight = 0;
            }
          }
        }
      },
    });
  },
  methods: {
    isSetHeader() {
      return (
        process.env.NODE_ENV === "development" ||
        process.env.TARO_ENV === "weapp" ||
        this.isHeader
      );
    },
    goBack() {
      if (typeof this.onBack === "function") {
        this.onBack();
      } else {
        Taro.navigateBack({
          fail: () => { // 解决返回按钮点击无效的问题
            const PROJECT_NAME = process.env.PROJECT_NAME; // 全局变量 位于 项目/config/index.js env { } 配置中
            const url =
              PROJECT_NAME == "terminal"
                ? "/pages/index/index"
                : PROJECT_NAME == "dealer"
                ? "/views/index/index"
                : PROJECT_NAME == "customer"
                ? "/pages/index/index"
                : PROJECT_NAME == "guide"
                ? "/pages/index/index"
                : "";
            if (PROJECT_NAME == "terminal") {
              Taro.switchTab({
                url,
              });
            } else {
              Taro.redirectTo({
                url,
              });
            }
          },
        });
      }
    },
    classNames() {
      return classNames(["bm-layout"], this.className);
    },
  },
};
