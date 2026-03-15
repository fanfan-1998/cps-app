/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-09 10:05:02
 * @Description: file content
 */
import { getCompany } from "../utils/common";
import "./index.scss";
export default {
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    columns: {
      type: Array,
      default: []
    },
    dataSource: {
      type: Array,
      default: []
    },
    sortIndex: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      cellStyles: {},
      newcolumns: this.columns,
      newDataSource: this.dataSource
    };
  },
  watch: {   
    dataSource: {
      immediate: true,
      handler(newV, _oldV) {
        if(newV && Object.keys(newV).length) {
          this.newDataSource = newV;
        }
      },
      deep: true
    },
  },
  created() {
    this.resetColumns();
    this.resetDataSource();
  },
  methods: {
    getCellStyles(items, _index) {
      let width = items.width || 100;
        if (process.env.TARO_ENV === "weapp") {
          width = width;
        } else {
          width = width / 2;
        }
      return { width: `${width}${getCompany()}` };
    },
    /** 重置dataSource*/    
    resetDataSource() {
      
    },
    /** 重置columns*/    
    resetColumns() {
      
    },

  }
};
