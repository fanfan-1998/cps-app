/*
 * @Author: chenlei
 * @Date: 2021-08-21 11:02:59
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-03 11:27:44
 * @Description: 列表-筛选组件
 */
import "./index.scss";
import classNames from 'classnames';
import mixins from "../mixins";

const SIZE_CLASS = {
  normal: 'normal',
  small: 'small',
}

const FILTER_TYPE = {
  change: 'change',
  submit: 'submit',
  search: 'search',
  tag: 'tag'
}

export default {
  mixins: [mixins],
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
    options: {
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
      default: () => {
        return {}
      },
    },
  },
  watch: {
    /**
     * @description: 监听controlParams属性变化（目前仅支持tagValue切换，其他的待扩展）
     */
    controlParams: {
      immediate: true,
      handler(newV, _oldV) {
        if(newV && !this.deepEqual(newV, _oldV) ) {
          const { tagValue } = newV || {};
          if(tagValue) {
            const tag = this.filter("tag")
            if(tag && tag.length > 0) {
              this.isTag = true;
              this.tag = tag[0]
            }
            this.handleTagChange(tagValue, true);
          }
        }
      },
      deep: true
    },
  },
  computed: {
    rootClassName() {
      return ['bm-filter']
    },
    classObject() {
      const { size, circle, full } = this
      return {
        [`bm-filter--${SIZE_CLASS[size]}`]: SIZE_CLASS[size],
        'bm-filter--circle': circle,
        'bm-filter--full': full,
      }
    }
  },
  methods: {
    classNames,
    filter(type) {
      return this.options.filter((filter) => FILTER_TYPE[filter.trigger] === type);
    },
    handleInputChange(value) {
      this.onChange && this.onChange(value, Object.assign({},this.search, {
        type: "search"
      }));
    },
    handleTagChange(value, isJump = false) {
      this.controlParams.tagValue = value;
      this.tag = Object.assign({},this.tag, {
        value,
        type: "tag",
        isJump // tap之间通过路由跳转
      });
      this.onChange && this.onChange(value, this.tag);
    },
    handleDrawerChange(data) {
      this.onChange && this.onChange(data, Object.assign({},this.moreOption, {
        type: "submit"
      }));
      this.doDrawer();
    },
    doDrawer() {
      this.isShow = !this.isShow;
    },
  },
  created() {
    let moreOption = this.filter("submit"), search = this.filter("search"), tag = this.filter("tag");
    if(moreOption && moreOption.length > 0) {
      this.isMore = true;
      this.moreOption = moreOption[0];
    }

    if(search && search.length > 0) {
      this.isSearch = true;
      this.search = search[0]
    }

    if(tag && tag.length > 0) {
      this.isTag = true;
      this.tag = tag[0]
    }
  },
  data() {
    return {
      isShow: false,
      isMore: false,
      isSearch: false,
      isTag: false,
      tag: {},
      moreOption: {},
      search: {}
    }
  }
}
