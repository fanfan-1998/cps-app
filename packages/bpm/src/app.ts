/*
 * @Author: chenlei
 * @Date: 2021-07-22 18:29:31
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-05-24 15:52:20
 * @Description:
 */
import Vue from "vue";
import store from "./store/index";
import Taro from "@tarojs/taro";
import '@tarojs/taro/html.css';
import "./plugins";
import "./app.scss";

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
    const jwt="eyJ6aXAiOiJHWklQIiwia2lkIjoiYWRtaW4iLCJ0eXAiOiJ1IiwidGVuYW50Q29kZSI6ImRlZmF1bHQiLCJhbGciOiJIUzUxMiJ9.H4sIAAAAAAAAAG1UwWobMRD9F519WI1WK8m30l5ySMihUHApRezKzsJaMutd2hByKi0t9JDeeg0Ucsux0EA-x3H7F5WydvwW4pPf6M2bp5nRXrB-7drazwObXrDQLk7s0rEp29xeP3z78_D16t-n-82vm833OzZhTVjU_vX5KhL4hIWV80cVm_q-aeKZ9YveLtwet6FxL0Pl1mz6lr14dXx0wt5NWOe89V2KxxqVm9u-6aJw62yzK_z39-ft3c329np79WXz42c8XNn1-kNoYyVGShdaU0HaWFWWZq61I5o7W1Vl7mSR2GHdPdWdvckef1yl4vM2LAf3g8W6cr6ru_MhxvqUfRZ8-s-lynSuiOukGduyszybDYKkdqWed_2ex-PyrG6q1vnTZxwJmRiPgFOm5QGQMXsQYVYAzUCOyGgPKOOCH3JIFQhyAIVCaQNqKgNanh9OuAFpTvIAMg6uhVAoANJcZwjgCkQK1RSocbgCFxkCDYBjdxSBA2wvV2jHCDSKOaJAGmEdAa4leuNIEzhTFCAFPSCTowB0lAgF1FND0oBxKcyoBxpyBIyES4E0HL2GAQsJRoWUeJ9RD3DFRrRRRwmBwr3Wo63K04Pcv9X0sHANbFmG3ncxbKtl7WMkfaT88NSG0OWEuY-r-B0qtCy04txc_geHmtrYywQAAA.Hx_wcK3Fb5_NdGLZ6lWMpzZmN2b0AC_5-cko0h5WvkPPZhEjKpYaqJUDWjvXd7W6U14kq2NXoKkhN5xGmHtDwQ"
    Taro.setStorageSync("userJwt", {
      loginUserToken: options.jwt || jwt
    });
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
    return h("block", this.$slots.default);
  }
};

export default App;
