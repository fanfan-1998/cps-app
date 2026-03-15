<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-07-27 17:14:49
 * @Description: 空白页
-->
<template>
  <view />
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login } from "@/api";
import { getUrlPrames, isEmpty ,getWxCode} from "@/utils/common";

export default {
  name: "Blank",
  data() {
    return {
      // objData: {},
    };
  },
  created() {
    // let obj = getUrlPrames();
    // this.objData = obj;
    // obj = {
    //   cxfyzzpcxaqcwmai: null,
    //   exzvsxwhvcvcctyk: null,
    //   oictwizfeumvvukh: null, // openId
    //   pazjofxkyvyoosot: null,
    //   penijmgsbybkfjvr: null,
    //   pthxivgijazekrss: null,
    //   twpbmjhfxodboggf: null, // 手机号
    //   ujlrwebjruzddjnu: null,
    //   vfymoeapvkxygsef: null,
    //   vfymxygsefoeapvk: null,
    //   whspxyaumrkpgppm: null,
    //   wntyjilgzehqkbmy: null,
    //   terminalCode: null, // 终端编码
    //   customerCode: null, // 客户编码
    //   ...obj,
    // };
    // this.$store.commit("setAppType", isEmpty(obj) ? 1 : 2);
    // if (process.env.TARO_ENV === "weapp") {
    //   wx.login({
    //     success(res) {
    //       const code = res.code;
    //       console.log('code！>>' , res)
    //       if (code) {
    //         const appId = 'wx40d7ea00599878ef';
    //         const secret = '7a9d8341a112871c4815d7489126eac6';
    //         //发起网络请求
    //         wx.request({
    //           url: `https://api.weixin.qq.com/sns/jscode2session?appId=${appId}&secret=${secret}&js_code=${code}&grant_type=authorization_code`,
    //           data: {},
    //           header: {
    //             'content-type': 'json'
    //           },
    //           success(res) {
    //             console.log('登录成功！>>' , res)
    //           }
    //         })
    //       } else {
    //         console.log('登录失败！>>' + res.errMsg)
    //       }
    //     }
    //   })
    // }
    // if (
    //   !isEmpty(obj.twpbmjhfxodboggf) &&
    //   (!isEmpty(obj.terminalCode) || !isEmpty(obj.customerCode))
    // ) {
    //   this.login(obj);
    // } else {
      let url;
    //   if (!isEmpty(Taro.getStorageSync("userInfo"))) {
    //     if (process.env.TARO_ENV === "weapp") {
    //       Taro.reLaunch({$
    //         url: "/pages/index/index",
    //       });
    //     } else {
    //       window.location.replace(`${window.location.origin}/terminal/index`);
    //     }
    //     return;
    //   } else {
        url = "/pages/login/index";
    //   }
      Taro.reLaunch({
        url,
      });
    // }
    // this.login()
  },
  methods: {
    // async login(obj) {
    //   const res = await request.post(login.LOGIN_BLANK, obj);
    //   if (res && res !== true) {
    //     this.$store.commit("login", {
    //       ...res,
    //       userPhone: this.objData.twpbmjhfxodboggf,
    //     });
    //     Taro.reLaunch({
    //       url: "/pages/index/index",
    //     });
    //   } else {
    //     Taro.reLaunch({
    //       url: "/pages/login/index",
    //     });
    //   }
    // },
      login(){
        Taro.showLoading({
            title: "自动登录中...",
            mask: true,
        });
        this.$store.commit("outLogin"); // 清空用户之前的登录状态
        getWxCode().then(code => {
            if(code){
                return  request.form(
                    login.LOGIN_PHONE,
                    {
                      checkCode:code,
                      type:7
                    },
                    {},
                    "terminal"
                  )
            }
        }).then(res => {
          if(res){
              const { jwt: loginUserToken, identityType } = res;
              Taro.setStorageSync("userJwt", loginUserToken);
              Taro.setStorageSync("userType", identityType);

              return Promise.all([request.get(login.GET_TERMINAL_LIST, {
                userName: res.account,
                shareBenefits: true
              }),Promise.resolve(res)])
          }
        }).then(([terminalList,res]) => {
              if (terminalList) {
                Taro.setStorageSync(
                  "terminalList",
                  terminalList.terminalList || []
                );
                Taro.setStorageSync(
                  "terminalVoItem",
                  terminalList.terminalList ? terminalList.terminalList[0] : []
                );
                console.log("terminalVoItem ===>自动登录终端" , Taro.getStorageSync('terminalVoItem'));
              }
              Taro.hideLoading()
              this.setUserInfo(res); // 更新用户信息并跳转至首页
        }).catch(() => {
          Taro.hideLoading()
          Taro.showToast({
            title: "自动登录失败!",
            icon: "none",
            duration: 3000,
          });
          setTimeout(() => {
            Taro.reLaunch({
              url: "/pages/login/index",
            });
          },1500)

        }).finally(() => {
          // Taro.hideLoading()
        })

      },
      setUserInfo(res) {
        this.$store.commit("login", { ...res, userPhone: this.phone });
        if (process.env.TARO_ENV === "weapp") {
          Taro.reLaunch({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/terminal/index`);
        }

      },
  },
};
</script>
