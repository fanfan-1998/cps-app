/*
 * @Author: liyang
 * @Date: 2021-11-22 16:56:36
 * @LastEditTime: 2023-06-01 15:40:22
 * @LastEditors: Tang Hao
 * @Description: 明细列表组件
 * @FilePath: /cps-h5/packages/bm-ui/components/detailed-list/index.ts
 */
import { CommonEvent } from '@tarojs/components/types/common'
import classNames from 'classnames';
import mixins from "../mixins";
import './index.scss';
import Taro, { eventCenter, getCurrentInstance } from "@tarojs/taro";
export default {
  mixins: [mixins],
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
    className: {
      type: [Object, String],
      default: () => { },
    },
    data: {
      type: Array,
      default: [],
    },
    /**
     * @description: 表单规则
     * className 组件名称
     * title     标题
     * type 控件类型
     *      line 虚线
     *      many 当前字段是数组的话，结合render使用
     *      select 下拉框
     *      input  默认是input
     *
     * field  表单字段
     * show   是否展示当前控件
     * render 渲染新的值
     */
    rule: {
      type: Array,
      default: () => [],
    },
    /**
     * @description: 是否显示标题
     */
    showTitle: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      default: undefined,
    },
    contentHeight: {
      type: Number,
      default: undefined,
    },
    rowCheckedData: {
      type: Object,
      default: () => {
        return {
          checkable: false,
          checkedIcon: null,
          checkedNoneIcon: null,
          checkedKeys: [],
          isCheckedAll: false, //是否全选
          onChecked: null,
          type: 'checkbox' // 必填属性 checkbox 复选  radio 单选
        }
      },
    }
  },
  data() {
    return {
      newData: this.data,
      dataStatus: [],
      types: ['line', 'many'],
      checkedDta: this.rowCheckedData
    };
  },
  watch: {
    data(val) {
      const _data = val || [];
      this.newData = _data.map(v => ({ ...v, detailChecked: false }));
      this.newData = _data
      this.setDataStatus(_data);
    },
    checkedDta: {
      immediate: true,
      handler(_newV, _oldV) {
        this.checkedDta = _newV;
      },
      deep: true
    },
  },
  created() {
    this.setDataStatus(this.newData)
  },
  mounted() {
    this.initPage();
  },
  computed: {
    rootClassName() {
      const rootClassName = ['bm-detailed-list']
      return rootClassName
    },
    showDropDown() {
      return this.contentHeight && this.dataStatus.length
    }
  },
  methods: {
    classNames,
    initPage() {
      if (this.isWeapp()) {
        const onReadyEventId = getCurrentInstance().router.onReady;
        eventCenter.once(onReadyEventId, () => {
          const query = Taro.createSelectorQuery();
          query
            .select(`#content`)
            .fields({ node: true, size: true })
            .exec((res) => {
              console.log('res<<<>>', res)
            });
        });
      } else {
        Taro.eventCenter.on("onPageReady", () => {
          Taro.nextTick(() => {
            const query = Taro.createSelectorQuery();
            // query
            //   .select('#content')
            //   .boundingClientRect()
            //   .exec((res) => {
            //     let el = document.getElementById('content');
            //     console.log('zzzzz', res, el)
            //   });
          });
        });
      }
    },
    selectorQueryClientRect(selector: string,) {
      new Promise(resolve => {
        const query = Taro.createSelectorQuery()
        query
          .select(selector)
          .boundingClientRect((res) => {
            resolve(res)
          })
          .exec()
      })
    },
    getShowTitle(index) {
      let str = this.title ? "" : "bm-labelTitle-hidden";
      if (this.showDropDown) {
        const isOpen = this.dataStatus[index].isOpen
        str += ` bm-labelTitle-${isOpen ? 'open' : 'hide'}`
      }
      return str
    },
    getContentClass(index) {
      if (this.showDropDown) {
        const isOpen = this.dataStatus[index].isOpen
        return `content-${isOpen ? 'open' : 'hide'}`
      }
      return ''
    },
    setDataStatus(data) {
      this.dataStatus = data.map(v => ({ isOpen: false }));
    },
    getDictData(dictCode) {
      const dictData = this.$store?.state?.dict?.dicts;
      return dictData ? dictData[dictCode] : [];
    },
    renderClassName(i, record, index) {
      if (typeof i.className === "function") {
        return i.className(record[i.field], record, index);
      }
      if (typeof i.className === "string") {
        return i.className;
      }
      return "";
    },
    render(i, record, index) {
      if (typeof i.render === "function") {
        return i.render(record[i.field], record, index) || "-";
      }
      if (i.dictCode) {
        const dictData = this.getDictData(i.dictCode) || []
        return dictData.find(v => v.value === record[i.field])?.label || '-'
      }
      return record[i.field] || "-";
    },
    show(i, record, index) {
      if (typeof i.show === "function") {
        return i.show(record[i.field], record, index) ?? false;
      }
      return true;
    },
    handelOnClick(i, record, index) {
      if (typeof i.click === "function") {
        i.click(record[i.field], record, index);
      }
    },
    open(status, index) {
      this.dataStatus[index].isOpen = status
    },
    getContentStyle(index) {
      if (this.contentHeight) {
        if (!this.dataStatus[index].isOpen) {
          return { height: `${this.contentHeight}px` }
        }
      }
    },
    isShow() {
      return this.showDropDown
    },
    changeCheckStatus(item, index) {
      this.$emit('click', item)
      console.log(this.rowCheckedData);
      this.newData = this.newData.map((v, vindex) => {
        if (this.rowCheckedData.type !== "checkbox") {
          if (item.id) {
            if (item.id === v.id) {
              v.detailChecked = !v.detailChecked;
            } else {
              if (this.rowCheckedData.type !== "checkbox") {
                v.detailChecked = false;
              }
            }
          } else {
            if (index === vindex) {
              v.detailChecked = !v.detailChecked;
            } else {
              if (this.rowCheckedData.type !== "checkbox") {
                v.detailChecked = false;
              }
            }
          }
        } else {
          if (item.id) {
            if (item.id === v.id) {
              v.detailChecked = !v.detailChecked;
            }
          } else {
            if (index === vindex) {
              v.detailChecked = !v.detailChecked;
            }
          }
        }
        return { ...v }
      });
      const checkedData = this.newData.filter(v => v.detailChecked)
      if (!this.isEmpty(this.newData) && checkedData.length === this.newData.length) {
        this.checkedDta.isCheckedAll = true;
      } else {
        this.checkedDta.isCheckedAll = false;
      }
      this.setSelectData();
    },
    changeCheckAll() {
      console.log('first', first)
      this.checkedDta.isCheckedAll = !this.checkedDta.isCheckedAll;
      this.newData = this.newData.map(v => ({ ...v, detailChecked: this.checkedDta.isCheckedAll }));
      this.setSelectData();
    },
    setSelectData() {
      if (typeof this.rowCheckedData.onChecked === 'function') {
        const checkedData = this.newData.filter(v => v.detailChecked)
        const checkedKeys = checkedData.filter(v => v.id);
        this.rowCheckedData.onChecked({ checkedData, checkedKeys })
      }
    },
    radioStyle(item, index) {
      const { checkedIcon, checkedNoneIcon, isCheckedAll } = this.checkedDta;
      let style = {}
      if (checkedIcon && checkedNoneIcon) {
        if (item) {
          style = { background: `url(${item.detailChecked ? checkedIcon : checkedNoneIcon}) no-repeat center /16px` }
        } else {
          style = { background: `url(${isCheckedAll ? checkedIcon : checkedNoneIcon}) no-repeat center /16px` }
        }

      }
      return style
    },
    radioClass(item) {
      const { checkedIcon, checkedNoneIcon, isCheckedAll } = this.checkedDta;
      if (!(checkedIcon && checkedNoneIcon)) {
        if (item) {
          return item.detailChecked ? 'radio-checked' : 'radio-none';
        } else {
          return isCheckedAll ? 'radio-checked' : 'radio-none';
        }
      }
    }
  }
}
