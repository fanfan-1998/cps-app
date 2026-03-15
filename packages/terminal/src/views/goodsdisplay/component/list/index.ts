/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-17 14:10:46
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  name: 'GoodsdisplayList',
  props: {
      dataSourse: {
        type: Array,
        default: []
      },
      listType: {
        type: Number,
        default: 0
      }
  },
  data() {
    return {
      status: this.approveStatus
    };
  },
  watch: {
    dataSourse(val) {
      console.log('更新的值>>>>',val);
    }
  },
  created() {
  },
  mounted() {
  },
  methods: {
    goPage(item) {
      if(item.openStatus === '去执行' && item.openStatus === '重新提交') {
        return
      }
      const listTypes = [1, 2]
      const pageType = listTypes.includes(this.listType) || this.openStatus === '已过期' ? 'view' : 'edit'
      this.$store.commit('setGoodsDisplayDetail', item)
      console.log('---跳转', pageType)
      Taro.navigateTo({
        url: `/views/goodsdisplay/details/index?pageType=` + pageType,
      });
    }
  }
};
