/*
 * @Author: your name
 * @Date: 2021-09-26 15:08:52
 * @LastEditTime: 2021-09-26 15:08:52
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/terminal/src/views/feedback/components/tips/index.ts
 */
/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-26 14:21:06
 * @Description: file content
 */
import "./index.scss";
export default {
  props: {
    prames: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {
      
    };
  },
  computed: {
    
  },
  created() {
    
  },
  methods: {
    goPage() {
      this.$taro.redirectTo({
        url: '/views/feedback/index?'
      });
    }
  }
};
