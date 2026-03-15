/*
 * @Author: chenlei
 * @Date: 2021-08-17 09:17:00
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-11-22 09:43:01
 * @Description:
 */

import classNames from 'classnames';
import request from "@/utils/request";

import "./index.scss";

import mixins from "../mixins";
export default {
  mixins: [mixins],
  props: {
    dataSourceUrl: {
      type: String,
      default: () => ''
    },
    className: {
      type: [Object, String],
      default: () => { }
    },
    customStyle: {
      type: [Object, String],
      default: () => { },
    },
    defaultParams: {
      type: Object,
      default: () => { },
    },
    componentName: {
      type: String,
      default: () => ''
    },
    filter: {
      type: Array,
      default: () => []
    },
    /**
     * @description: 传参数
     * @param {*} tagValue tag切换栏值
     * @param {*} dateValue 日期筛选值
     */
    controlParams: {
      type: Object,
      default: () => { },
    },
    onDataSourses: {
      type: Function,
      default: undefined
    },
    /** 接口改变拓展 **/
    interfaceChange:{
      type:Boolean,
      default: false
    },
    // 是否自动加载数据
    autoGetList: {
      type: Boolean,
      default: () => true,
    },
    // 是否为统计接口
    sumRequest: {
      type: Boolean,
      default: () => false,
    },
    // 设置滚动内容高度
    scrollViewStyle: {
      type: String,
      default: 'height:calc(100vh - 88px)'
    }
  },
  mounted() {
    this.autoGetList && this.getList(Object.assign({}, this.params, this.defaultParams, this.screens.params), this.screens.isContinuous)
  },
  watch: {
    dataSourceUrl(val) {
      this.url = val;
      if (this.url !== "" && val !== this.url) {
        this.reload(this.params);
      }
    }
  },
  computed: {
    classNames() {
      return classNames(['bm-scroll-view'], this.className)
    }
  },
  data() {
    return {
      loaded: 'more',
      params: {
        page: 1,
        size: 5
      },
      page: {},
      url: this.dataSourceUrl,
      scrollTop: 0,
      threshold: 50,
      data: [],
      screens: {
        params: {},
        isContinuous: undefined
      }

    }
  },
  methods: {
    async getList(params, isContinuous) {
      console.log('getList>>>>', { params, url: this.url, data: this.data })
      if (this.url && this.url !== '') {
        this.loaded = "loading"
        let _params = Object.assign({}, this.defaultParams, this.params, params);
        this.params = _params;
        if (this.isEmpty(params)) { // 重置赛选
          _params = Object.assign({}, this.defaultParams, { page: 1, size: 5 });
          this.params = { page: 1, size: 5 };
        }
        const resData = await request.get(this.url, { ..._params });
        // 获取红包统计数据 start
        let sumData = {}
        if (this.sumRequest) {
          sumData = resData
          var { records, ...page } = resData.pageList;
        // 获取红包统计数据 end
        } else if (this.interfaceChange) {
          var { records, ...page } = resData.recordReportVoPage;
        } else {
          var { records, ...page } = resData;
        }
        // const { records, ...page } = await request.get(this.url, { ..._params });
        let data = records ? records : [];
        // console.log(data, 'data')
        // 除滚动下拉,须合并data
        if (resData.current == 1 || (typeof isContinuous !== "undefined" && !isContinuous)) {
          this.data = data;
        } else {
          this.data = this.data.concat(data);
        }
        this.page = {...page};
        this.loaded = "more"
        this.onDataSourses && this.onDataSourses(this.data);
        // 获取红包统计数据 start
        if (this.sumRequest) {
          this.$emit('getSumData', sumData)
        }
        // 获取红包统计数据 end
      }
    },
    async reload(params) {
      // console.log('reload>>>>');
      if (this.url && this.url !== '') {
        const { records, ...page } = await request.get(this.url, { ...params });
        let data = records ? records : [];
        this.data = data;
        this.page = page;
        this.loaded = "more"
      }
    },
    onLower() {
      console.log('onLower')
      const { current, pages } = this.page;
      if (current < pages) {
        this.loaded = "loading"
        this.getList({
          page: current + 1
        });
      } else {
        this.loaded = "noMore"
      }
    },
    onUpper() {
      // console.log('onUpper')
    },
    handleChange(data, option) {
      let { type, field, isJump } = option;
      // 筛选时将原有的数据置空
      this.data = []
      // 点击tag时切换到第一页
      this.params.page = 1;
      if (type === "bm-picker") {
        let { value } = data;
        this.getList({
          [field]: value
        });
      } else if (type === "tag") {
        if (!isJump) {
          this.getList({
            [field]: data
          }, false);
        } else {
          this.screens = {
            params: {
              [field]: data
            },
            isContinuous: false
          }
        }

      } else if (type === "submit" || type === "search") {
        // console.log("data>>>", data);
        this.getList(data);
      }
    }
  }
}
