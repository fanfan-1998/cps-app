/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 11:13:42
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  name: 'FeedbackList',
  props: {
    config: {
      type: Object,
      default: () => {
        return {
          name: "",
          path: "",
          data: [],
        };
      },
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  mounted() {
  },
  methods: {
    goPage(item) {
      Taro.navigateTo({
        url: `${this.config.path}?details=${JSON.stringify(item)}`,
      });
    }
  }
};
