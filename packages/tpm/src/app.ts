/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-29 21:18:49
 * @Description:
 */
import Vue from "vue";
import Taro, { clearStorage } from "@tarojs/taro";
import '@tarojs/taro/html.css';
import "./plugins";
import "./app.scss";
import store from './store/index'

import request from "./utils/request";
import './utils/registerComponents'
// Vue.config.productionTip = false;
Vue.prototype.$taro = Taro;



const App = {
  store,
  created() {
    this.$instance = Taro.getCurrentInstance();

  },
  methods:{
    /**
     * 获取用户信息
     */
    async getUser(){
      const res = await request.get("/crm-mdm/v1/adminWeb/userDetail/findDetailByLoginUser")
      if(res){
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
    // console.log("onShow", options, this.$instance.router);
    // const jwt = "eyJraWQiOiJhZG1pbiIsInR5cCI6InUiLCJ0ZW5hbnRDb2RlIjoiZGVmYXVsdCIsImFsZyI6IkhTNTEyIn0.eyJ1c2VyaW5mbyI6eyJvcmdOYW1lIjoi5a6h5om55oiQ6YO95aSn5Yy6IiwibG9naW5UeXBlIjoxLCJvcGVuSWQiOm51bGwsImxhbmd1YWdlIjpudWxsLCJyb2xlQ29kZXMiOlsiQURNSU4iLCJEUzAwMDEiXSwidGVuYW50Q29kZSI6ImRlZmF1bHQiLCJyZWFsTmFtZSI6Iui2hee6p-euoeeQhuWRmCIsInBhc3N3b3JkIjoiMjc4Njg4MjYyODlhN2NjOWY4OGUyMmZlYWRkYzRlNTYiLCJmcm9tVHlwZSI6bnVsbCwiaWRlbnRpdHlUeXBlIjoidSIsInBob25lIjoiMTU3MDg0NzIxODYiLCJvcmdDb2RlIjoiWlowMDAwMDAyNyIsInBvc3ROYW1lIjoi6LaF57qn566h55CG5ZGYXzEiLCJwb3N0Q29kZSI6IlpXMDAwMDAwMTciLCJhY2NvdW50IjoiYWRtaW4iLCJ1c2VybmFtZSI6ImFkbWluIn0sImV4cCI6MTY2NTg4NDM4OH0.WZ64LOPcMvFzBgGo2NKVQWweUtO7RbnoA1vpZ18OGANskNnoLN1OCERaKFzHci43BLFnFCDCVc-Rlwpx0kYg0w"
    const jwt = "eyJraWQiOiJhZG1pbiIsInR5cCI6InUiLCJ0ZW5hbnRDb2RlIjoiZGVmYXVsdCIsImFsZyI6IkhTNTEyIn0.eyJ1c2VyaW5mbyI6eyJvcmdOYW1lIjoi5a6h5om55oiQ6YO95aSn5Yy6IiwibG9naW5UeXBlIjoxLCJvcGVuSWQiOm51bGwsImxhbmd1YWdlIjpudWxsLCJyb2xlQ29kZXMiOlsiQURNSU4iLCJEUzAwMDEiXSwidGVuYW50Q29kZSI6ImRlZmF1bHQiLCJyZWFsTmFtZSI6Iui2hee6p-euoeeQhuWRmCIsInBhc3N3b3JkIjoiMjc4Njg4MjYyODlhN2NjOWY4OGUyMmZlYWRkYzRlNTYiLCJwb3N0Q29kZXMiOlsiWlcwMDAwMDAxNyJdLCJmcm9tVHlwZSI6bnVsbCwiaWRlbnRpdHlUeXBlIjoidSIsInBob25lIjoiMTU3MDg0NzIxODYiLCJvcmdDb2RlIjoiWlowMDAwMDAyNyIsInBvc3ROYW1lIjoi6LaF57qn566h55CG5ZGYXzEiLCJjaGlsZHJlblBvc3RDb2RlcyI6WyJaVzAwMDAwMzUxIiwiWlcwMDAxMjA4NSIsIlpXMDAwMTIyOTkiLCJaVzAwMDAwMTA2IiwiWlcwMDAxMjA5MSIsIlpXMDAwMTIzMDIiLCJaVzAwMDAwMjc2IiwiWlcwMDAwMDI3NCIsIlpXMDAwMDAyNjciLCJaVzAwMDAwMTA5IiwiWlcwMDAxMjM3MCIsIlpXMDAwMDAyNDQiLCJaVzAwMDEyMTkxIiwiWlcwMDAwMDEyNSIsIlpXMDAwMDAwMTUiLCJaVzAwMDEyMzM3IiwiWlcwMDAwMDI0OSIsIlpXMDAwMTIxODAiLCJaVzAwMDEyMTgxIiwiWlcwMDAxMjIyNyIsIlpXMDAwMDAwMTciLCJaVzAwMDEyMzE2IiwiWlcwMDAwMDEzMCIsIlpXMDAwMDAxMzgiLCJaVzAwMDAwMTE2IiwiWlcwMDAxMjA3MiIsIlpXMDAwMDAyNTEiLCJaVzAwMDEyMTc5IiwiWlcwMDAxMjE5MyIsIlpXMDAwMDAyNDIiLCJaVzAwMDAwMjM2IiwiWlcwMDAxMjE5MiIsIlpXMDAwMDAxMTMiLCJaVzAwMDEyMjU2IiwiWlcwMDAwMDExMiIsIlpXMDAwMDAxMzEiLCJaVzAwMDEyMDkyIiwiWlcwMDAwMDI3MCIsIlpXMDAwMTIyOTQiLCJaVzAwMDAwMTE1IiwiWlcwMDAwMDIyMSIsIlpXMDAwMTIwNzciLCJaVzAwMDAwMTk4IiwiWlcwMDAwMDExOCIsIlpXMDAwMTIwMzUiLCJaVzAwMDEyMTUzIiwiWlcwMDAwMDExNyIsIlpXMDAwMDAxODQiLCJaVzAwMDEyMzUyIiwiWlcwMDAwMDM1NSIsIlpXMDAwMDAxMzIiLCJaVzAwMDAwMTExIiwiWlcwMDAwMDI1NSIsIlpXMDAwMDAxOTMiLCJaVzAwMDAwMjIzIiwiWlcwMDAwMDI3NSIsIlpXMDAwMTIyODQiLCJaVzAwMDEyMTk0Il0sInBvc3RDb2RlIjoiWlcwMDAwMDAxNyIsImFjY291bnQiOiJhZG1pbiIsInVzZXJuYW1lIjoiYWRtaW4ifSwiZXhwIjoxNjY5Nzc2MDUyfQ.tgZNqXjls1-vqv9LxXa6vkkxYP3-qSLlXpRkzt9dSQ1L90076KgF6maq6E305zY2MfOEn1bdDGuckO8FAkPnbg"
    Taro.setStorageSync("userJwt", {
      loginUserToken: options.jwt || jwt
    });
    console.log('onShow')
    this.getUser()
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
    console.log('render')
    return h("block", this.$slots.default);
  }
};

export default App;
