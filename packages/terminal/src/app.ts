/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: chenlei
 * @LastEditTime: 2023-05-18 11:38:18
 * @Description:
 */
import Vue from "vue";
import store from "./store/index";
import Taro from "@tarojs/taro";
import "./plugins";
import request from "./utils/request";
import "./app.scss";

console.log('环境》》》', { NODE_ENV: process.env.NODE_ENV, TARO_ENV: process.env.TARO_ENV, })
console.log('cps终端小程序环境》》》', { NODE_ENV: process.env.NODE_ENV, TARO_ENV: process.env.TARO_ENV,appid: 'wxca78e1aae64b3de7' })
// Vue.config.productionTip = false;
Vue.prototype.$taro = Taro;

// 1: 终端 2: 经销商 3: 消费者端
Vue.prototype.$appType = 1;
Vue.prototype.$request = request;

// const toast = {
//   show: (options: Taro.showToast.Option) => {
//     Taro.eventCenter.trigger('showToast', options)
//   }
// }
//
// Taro.customToast = toast

if(!Taro.getStorageSync('terminalVoItem')) {
  Taro.reLaunch({
    url: "pages/login/index"
  })
}
const App = {
  store,
  created() {
    this.$instance = Taro.getCurrentInstance();
  },
  mounted() {
  },
  /**
   * 在小程序环境中对应 app 的 onLaunch
   * @param options
   */
  async onLaunch(options) {

  },
  /**
   * 程序启动，或切前台时触发
   * @param options
   */
  onShow(options) {},
  /**
   * 程序要打开的页面不存在时触发
   * @param to
   */
  onPageNotFound(to) {
    console.log("未找到页面", to.path);
  },
  render(h) {
    // this.$slots.default 是将要会渲染的页面
    return h("block", this.$slots.default);
  }
};

export default App;
