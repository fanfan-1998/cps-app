/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-21 14:23:35
 * @Description: file content
 */
// import Taro from "@tarojs/taro";
import formatText from "./formatText";
import { transformMoney } from "../utils/tool";
import mixins from "../mixins";
import classNames from "classnames";
import "./index.scss";
export default {
  name: "FormText",
  mixins: [mixins],
  props: {
    className: {
      type: [Object, String],
      default: () => {}
    },
    value: {
      type: [String, Number],
      default: () => {}
    },
    props: {
      type: Object,
      default: () => {}
    },
    /**
     * 表单中转换只读组件的原组件类型(编辑组件)
     */
    originType: {
      type: String,
      default: () => {}
    },
    //格式化数据
    formatter: Function,
    /**
     * 金额数字精度处理 传入value必须是数字，否则原值显示 此属性将废弃
     */
    money: {
      type: [Boolean, Number],
      default: () => {}
    },
    dictCode: {
      type: String,
      default: () => {}
    }
  },
  data() {
    return {
      showText: undefined,
      colorType: undefined,
      newValue: this.value,
      formatData: undefined,
      dictData: []
    };
  },
  watch: {
    value(val) {
      console.log('form-text-value', val);
      this.newValue = val;
      this.setShowText();
    }
  },
  created() {
    if (this.dictCode) {
      this.getDictData();
    }
  },
  mounted() {
    this.setShowText();
  },
  computed: {
    rootClassName() {
      const rootClassName = ['bm-form-text']
      if (this.colorType) {
        rootClassName.push(`bm-color-${this.colorType}`)
      }
      return rootClassName
    },
  },
  methods: {
    classNames,
    getDictData() {
      const dictData = this.$store?.state?.dict?.dicts;
      this.dictData = dictData ? dictData[this.dictCode] : [];
    },
    setShowText() {
      if (this.formatter) {
        //自定义格式化
        this.showText = this.formatter(this.newValue);
      } else if(this.originType) {
        //组件 格式化显示数据
        this.formatData = formatText({
          originType: this.originType,
          value: this.value,
          props: this.props || {},
          dictData: this.dictData
        });
        this.showText = this.formatData && this.formatData.value;
      }
      if (typeof this.showText === "undefined") {
        this.showText = this.newValue;
      }
      if (this.showText === undefined || this.showText === null) {
        this.showText = "";
      } else if (this.showText.toString) {
        this.showText = this.showText.toString();
      }
      // 金额处理
      if (this.money) {
        let precision = typeof this.money === "number" ? this.money : 2;
        this.showText = transformMoney(this.showText, true, precision);
      }
      // 数据字典处理
      if (this.dictCode) {
        const currentItem =
          this.dictData && this.dictData.find(v => v.value == this.newValue);
        if (currentItem && currentItem.label) {
          this.showText = currentItem.label;
          this.colorType = currentItem.colorType;
        }
      }
      //空数据 使用 -- 填充
      if (this.showText === "" || this.showText === undefined) {
        this.showText = "-";
      }
    }
  }
};
