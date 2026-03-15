/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-18 15:57:20
 * @Description:
 */
import Vue from "vue";
import store from "./store/index";
import Taro from "@tarojs/taro";
import '@tarojs/taro/html.css';
import "./plugins";
import "./app.scss";
import request from "./utils/request";
import { home } from "./api";
// Vue.config.productionTip = false;
Vue.prototype.$taro = Taro;

const App = {
  store,
  created() {
    this.$instance = Taro.getCurrentInstance();
    this.getUser()
  },
  methods:{
    async getUser(){
      Taro.setStorageSync("userName", 'admin');
      let parmas={
        "mVwZwrzh3Z":"admin"
      }
      const res = await request.get(home.LOGIN_GET,parmas)
      if(res){
        Taro.setStorageSync("userInfo", res);
        this.$store.commit("login", res);
      }
    },
  },
  mounted() {
    console.log("this.$instance", this.$instance.router, this.$store);
  },
  /**
   * 在小程序环境中对应 app 的 onLaunch
   * @param options
   */
  onLaunch(options) {
    console.log("onLaunch", options, this.$instance.router);
  },
  /**
   * 程序启动，或切前台时触发
   * @param options
   */
  onShow(options) {
    console.log("onShow", options, this.$instance.router);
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
