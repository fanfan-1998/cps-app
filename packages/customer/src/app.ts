/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-27 10:45:57
 * @Description:
 */
import Vue from "vue";
import store from "./store/index";
import Taro from "@tarojs/taro";
import '@tarojs/taro/html.css';
import "./plugins";
import "./app.scss";
// Vue.config.productionTip = false;
Vue.prototype.$taro = Taro;

const App = {
  store,
  created() {
    this.$instance = Taro.getCurrentInstance();
  },
  componentDidMount() {


  },
  mounted() {
  },
  /**
   * 在小程序环境中对应 app 的 onLaunch
   * @param options
   */
  onLaunch(options) {
    this.$store.dispatch('appLogin', true)
    // console.log("onLaunch", options, this.$instance.router);
  },
  /**
   * 程序启动，或切前台时触发
   * @param options
   */
  onShow(options) {
    // console.log("onShow", options, this.$instance.router);
  },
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
