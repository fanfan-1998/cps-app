<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 11:01:45
 * @Description:
-->
<template>
  <bm-layout title="红包" :header="true">
    <div class="wallet-wrap">
      <div class="header">
        <div class="p1">
          <view @tap="() => doPage(1)" class="info-right">
            红包明细 <view><bm-icon type="bm-right-line" /></view>
          </view>
        </div>
        <!-- <div class="p2">
          <view @tap="() => doPage(2)" class="info-right">
            提现规则
            <view><bm-icon type="bm-right-line" /></view>
          </view>
        </div> -->
        <div>

          <div>
            <div class="p3">
              <div class="image"></div>
            </div>
            <div class="p4">
              <label>¥</label><span>{{ balance || 0}}</span>
            </div>
            <div class="p5">
              <!-- <div class="p5-text1">提现门槛100.00</div> -->
              <div class="p5-text2">当前剩余余额</div>

            </div>
          </div>
          <div>
            <div style="display:flex;justify-content: center;font-size: 26rpx;
    color: #6d6d6d;margin-bottom: 30rpx">
              <span>可提现红包余额: </span>
              <label>¥</label><span>{{ withdrawBalance || 0}}</span>
            </div>
          </div>
        </div>


        <div class="p6">
          <view class="bm-button bm-button-linear" @tap="() => toWithdraw()">
            申请提现
          </view>
        </div>
        <view class="sum-box">
          <view
            @tap="handleSumDetail(key)"
            class="sum-item"
            v-for="(item, key) in sumData"
            :key="key"
          >
            <view class="amount">
              {{ item.value }}
            </view>
            <view class="title">
              {{ item.title }}
            </view>
          </view>
        </view>
      </div>

      <div class="contract" v-show="isShow">
        <view class="contract-box" @tap="() => visibleModal(1)">
          <div class="left"><bm-icon type="bm-a-chakanfuwuhetong1x" /></div>
          <div>查看服务合同</div>
          <div class="right">
            <div class="right-box">
              <span :class="canToWithdrawals.needVerify && 'status'"
                >{{ getStatusName }}
              </span>
              <bm-icon type="bm-right-line" />
            </div>
          </div>
        </view>
      </div>
      <!-- <div class="p6">
        <view class="bm-button bm-button-linear" @tap="() => visibleModal(2)">
          提现
        </view>
      </div> -->
      <bm-modal
        :height="200"
        title="提示"
        content="您所签署的分利协议会产生现金红包奖励，需要您签署一份服务合同以便我们向您发放红包"
        :visible="needSignVisible"
        :onCancel="() => onModal('two', 0)"
        :onOk="() => onModal('two', 1)"
        ok-text="去签署"
        cancel-text="暂不签署"
      />
      <bm-modal
        :height="200"
        title="提示"
        content="思念委托第三方进行扫码监督和红包权益兑付，请签订相关服务合同；您的信息仅用于红包权益兑付，请放心填写"
        :visible="needVerifyVisible"
        :onCancel="() => onModal('three', 0)"
        :onOk="() => onModal('three', 1)"
        ok-text="去认证"
        cancel-text="暂不认证"
      />
      <bm-modal
        :height="200"
        title="提示"
        :content="updateVerify.msg"
        :visible="updateVerify.visible"
        :onCancel="() => onModal(updateVerify.type, 0)"
        :onOk="() => onModal(updateVerify.type, 1)"
        :ok-text="updateVerify.okText"
        :cancel-text="updateVerify.cancelText"
      />
      <bm-modal
        :visible="visible"
        :height="360"
        :closable="false"
        :mask-closable="true"
        ok-text="确认提交"
        :on-cancel="() => onModal('one', 0)"
        :on-ok="() => onModal('one', 1)"
        title="请验证登陆手机号"
      >
        <view class="verify-mobile">
          <view class="form-item-control-flex">
            <input
              class="control"
              type="number"
              placeholder="输入手机号"
              :value="formData.phoneCode"
              @input="(event) => handleChange('phoneCode', event)"
            />
          </view>
          <view class="form-item-control-flex">
            <input
              class="control"
              :maxlength="6"
              type="number"
              placeholder="输入验证码"
              :value="formData.verificationCode"
              @input="(event) => handleChange('verificationCode', event)"
            />
            <view class="code-text">
              <view
                v-if="!hasCode"
                @tap="getCode"
              >
                获取验证码
              </view>
              <text v-else-if="second"> {{ second }}s </text>
            </view>
          </view>
          <view class="form-remarks">
            <span class="action">* </span
            >验证成功后，该登录手机号会绑定您的微信账号，只有您的微信账号使用
            <span class="action">{{ formData.phoneCode }}</span>
            手机号登录时，才能对红包余额进行提现
          </view>
        </view>
      </bm-modal>
      <bm-toast
        :isOpened="success"
        text="验证成功"
        status="success"
        :duration="2000"
        :image="image"
        hasMask
        :onClose="onCloseToast"
      />
    </div>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { wallet, login } from "@/api";
import request from "@/utils/request";
import "./index.scss";
import { mapState } from "vuex";
import {
  isEmpty,
  getUrlPrames,
  getMonth,
  getSeason,
  getHalfYear,
  getYear,
} from "@/utils/common";
import mixins from "../../views/register/mixins";
import "@/utils/xback";
export default {
  mixins: [mixins],
  name: "Wallet",
  data() {
    return {
      api: login.REGISTER_VCODE,
      visible: false,
      costs: [
        {
          num: 200.0,
          title: "红包总计",
        },
        {
          num: 100.0,
          title: "已核销红包",
        },
        {
          num: 150.0,
          title: "未核销红包",
        },
      ],
      needSignVisible: false, //签署弹框可见性
      needVerifyVisible: false, //实名认证弹框可见性
      canToWithdrawals: {
        needSign: false, //是否需要签署协议
        contractSignUrl: "", // 签署协议url
        needVerify: false, //是否需要实名认证
        verifyUrl: "", // 实名认证url
      },

      formData: {
        phoneCode: "",
        verificationCode: "",
      },
      // 提交成功状态
      success: false,
      image: process.env.IMAGES_BASE_URL +
        "/register/success@2x.png",
      updateVerify: {
        msgData: [
          { label: "没有申请证书或者申请证书失败", value: 0 },
          { label: "成功申请证书", value: 1 },
          { label: "身份证已被使用，请重新认证", value: 2 },
        ],
        msg: "",
        visible: false,
        okText: "",
        cancelText: "",
        type: "",
      },
      sumData: [
        { title: "扫码返利", value: "0" },
        { title: "包量返利", value: "0" },
        { title: "陈列返利", value: "0" },
        { title: "手动扣减", value: "0" },
        { title: "已提现", value: "0" },
        { title: "已核销", value: "0" },
      ],
      // 提现是否绑定了手机号
      bindMobile: false,
      // 倒计时
      second: 0,
      // 倒计时
      hasCode: false,
      // 倒计时计时器
      countDownTimer: null,
      // 不允许提现
      notAllowdCash: false,
      balance: 0,
      withdrawBalance: 0,
    };
  },
  computed: mapState({
    app: (state) => state.app,
    userInfo: (state) => state.userInfo,
    getStatusName() {
      const { needVerify, needSign } = this.canToWithdrawals;
      if (needVerify || needSign) {
        if (needVerify) {
          return "待认证";
        }
        if (needSign) {
          return "待签署";
        }
      }

      return "";
    },
    isShow() {
      return this.canToWithdrawals.key === "zhangfangyun";
    },
  }),
  created() {
    const userInfo = Taro.getStorageSync("userInfo") || {};
    this.formData.phoneCode = userInfo.userPhone || userInfo.account;

    if (process.env.TARO_ENV === "h5") {
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
      XBack.listen((res) => {
        // Taro.redirectTo({
        //   url: "/pages/index/index",
        // });
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/terminal/index`);
        }
      });
    }

    // h5设置openId
    let obj = getUrlPrames();
    obj.openid &&
      this.$store.commit("setPublic", {
        value: obj.openid ? obj.openid.replace("#", "") : obj.openid,
        field: "publicOpenId",
      });
  },
  mounted() {
    // this.getAmount();
    this.verifyBindMobile();
  },
  onShow(res) {
    (this.needSignVisible = false), //签署弹框可见性
      (this.needVerifyVisible = false), //实名认证弹框可见性
      this.isWithdrawal();
    this.getAmount();
    this.handleGetSumData();
  },
  methods: {
    handleChange(key, event) {
      this.formData[key] = event.target ? event.target.value : event;
    },
    getCode() {
      const parames = `?phone=${this.formData.phoneCode}&type=terminal&smsType=60`
      request.post(wallet.SEND_VERIFY_CODE + parames).then(response => {
        this.second = 60
        this.hasCode = true
        this.countDownTimer = setInterval(() => {
          this.second--
          if (this.second == 0) {
            clearInterval(this.countDownTimer)
            this.hasCode = false
          }
        }, 1000)
      })
    },
    async onModal(type, i) {
      const { phoneCode, verificationCode } = this.formData;
      const { contractSignUrl, verifyUrl } = this.canToWithdrawals;
      if (!i) {
        this.visible = false;
        this.needSignVisible = false;
        this.needVerifyVisible = false;
        this.updateVerify.visible = false;
      }
      if (type === "one") {
        if (i) {
          if (isEmpty(phoneCode)) {
            Taro.hideLoading();
            Taro.showToast({
              title: "手机号不能为空",
              icon: "none",
            });
            return;
          }
          if (isEmpty(verificationCode)) {
            Taro.hideLoading();
            Taro.showToast({
              title: "验证码不能为空",
              icon: "none",
            });
            return;
          }
          // 验证码对应的手机号码是否正确
          const parames = `?verificationCode=${verificationCode}&phone=${phoneCode}`
          const res = await request.post(
            wallet.VERIFY_CODE + parames
          );
          if (res) {
            this.success = true;
            this.handleBindMobile()
          } else {
            Taro.showToast({
              title: "验证码失败",
              icon: "none",
            })
          }
        }
      }
      if (type === "two") {
        if (i) {
          //去签署
          // if (!isEmpty(contractSignUrl)) {
          if (process.env.TARO_ENV === "weapp") {
            // const navtitle = "信息填写";
            // Taro.navigateTo({
            //   url: `/views/webview/index?nav=${navtitle}&url=${contractSignUrl}`,
            // });
            const userInfo = Taro.getStorageSync("userInfo") || {};
            // 开发测试/体验版 修改 isTest = true 使用测试appid , 正式版修改 isTest = false 使用正式appid
            const appid = "8205011bec51ac68";
            Taro.navigateToMiniProgram({
              appId: "wxec2c72bc84c7d865", // 测试环境用
              path: `pages/changeTrains/index?terminalCode=${userInfo.participatorCode}&appid=${appid}`,
              // develop开发版；trial体验版；release正式版
              envVersion: "trial",
              success(res) {
                // 打开成功
                console.log("跳转小程序成功！", res);
              },
            });
          } else {
            window.location.href = contractSignUrl;
          }
          // }
        }
      }
      if (type === "three") {
        if (i) {
          // 去认证
          // if (!isEmpty(verifyUrl)) {
          if (process.env.TARO_ENV === "weapp") {
            // const navtitle = "信息填写";
            // Taro.navigateTo({
            //   url: `/views/webview/index?nav=${navtitle}&url=${verifyUrl}`,
            // });
            const userInfo = Taro.getStorageSync("userInfo") || {};
            // 开发测试/体验版 修改 isTest = true 使用测试appid , 正式版修改 isTest = false 使用正式appid
            const appid = "8205011bec51ac68";
            Taro.navigateToMiniProgram({
              appId: "wxec2c72bc84c7d865", // 测试环境用
              path: `pages/changeTrains/index?terminalCode=${userInfo.participatorCode}&appid=${appid}`,
              // develop开发版；trial体验版；release正式版
              envVersion: "trial",
              success(res) {
                // 打开成功
                console.log("跳转小程序成功！", res);
              },
            });
          } else {
            window.location.href = verifyUrl;
          }
          // }
        }
      }
      if (type === "four") {
        if (i) {
          // 申请证书
          const res = await request.patch(wallet.APPLY_CERT);
          if (res) {
            Taro.hideLoading();
            Taro.showToast({
              title: "成功申请证书",
              icon: "none",
              duration: 3000,
            });
          }
          await this.isWithdrawal();
        }
      }
      if (type === "five") {
        if (i) {
          // 重新认证
          const res = await request.patch(wallet.UPDATE_VERIFYURL);
          if (res && res !== true) {
            if (!isEmpty(res.verifyUrl)) {
              if (process.env.TARO_ENV === "weapp") {
                const navtitle = "信息填写";
                Taro.navigateTo({
                  url: `/views/webview/index?nav=${navtitle}&url=${res.verifyUrl}`,
                });
              } else {
                window.location.href = res.verifyUrl;
              }
            }
          }
        }
      }
    },
    // 提交成功后触发
    onCloseToast() {
      this.success = false;
      this.doPage(3, "?caseKey=weixinpay");
    },
    // 判断是否可以提现
    async isWithdrawal() {
      const res = await request.get(wallet.CANTOWITHDRAWAL);
      if (res && res !== true) {
        this.canToWithdrawals = res;
      }
    },
    toWithdraw(){
      Taro.navigateTo({
        url: "./withdrawal/index",
      });
    },
    async visibleModal(type) {
      const _this = this;
      this.formData.verificationCode = "";
      const { needVerify, needSign, neetCert, key, certStatus } =
        this.canToWithdrawals;
      // 走发大大
      // if (key === "zhangfangyun") {
      // 博智税筹系统
      if (key === "taxRaise") {
        if (needVerify) {
          // 1. 认证
          this.needVerifyVisible = true;
          return;
        } else if (neetCert) {
          // 申请证书(certStatus 为0申请证书 2重新认证 3申请失败联系管理员  都需要从新调 isWithdrawal 方法)
          if (certStatus !== 1) {
            _this.updateVerify.visible = true;
            _this.updateVerify.msg = _this.updateVerify.msgData.find(
              (v) => v.value == certStatus
            )?.label;
            if (certStatus === 0) {
              _this.updateVerify.okText = "申请证书";
              _this.updateVerify.cancelText = "暂不申请";
              _this.updateVerify.type = "four";
            }
            // 重新认证
            if (certStatus === 2) {
              _this.updateVerify.okText = "重新认证";
              _this.updateVerify.cancelText = "暂不认证";
              _this.updateVerify.type = "five";
            }
            // 申请失败
            if (certStatus === 3) {
              Taro.hideLoading();
              Taro.showToast({
                title: "申请失败，联系管理员",
                icon: "none",
              });
            }
          }
        } else if (needSign) {
          // 3. 签署协议
          this.needSignVisible = true;
          return;
        } else {
          // 合同
          if (type === 1) {
            const res = await request.get(wallet.CONTRACT);
            if (res && res !== true) {
              if (!isEmpty(res.viewUrl)) {
                if (process.env.TARO_ENV === "weapp") {
                  Taro.navigateTo({
                    url: `/views/webview/index?nav=信息填写&url=${res.viewUrl}`,
                  });
                } else {
                  window.location.href = res.viewUrl;
                }
              }
            }
          }
          // 提现
          if (type === 2) {
            // 是否允许提现
            if (this.notAllowdCash) {
              Taro.showToast({
                title: "当前微信账号不是提现绑定的微信账号!",
                icon: "none",
                duration: 3000
              });
              return
            }
            // 判断是否需要绑定手机号
            if (this.bindMobile) {
              this.doPage(3, "?caseKey=taxRaise");
            } else {
              // 需要绑定手机号
              this.visible = true;
            }
          }
        }
      }
      // 走微信
      if (key === "weixinpay") {
        console.log({
          publicOpenId: this.userInfo.publicOpenId,
          openId: this.userInfo.openId,
        });
        if (
          !isEmpty(this.userInfo.publicOpenId) &&
          !isEmpty(this.userInfo.openId) &&
          this.userInfo.publicOpenId !== this.userInfo.openId
        ) {
          Taro.hideLoading();
          Taro.showToast({
            title: "当前微信账号不是提现绑定微信账号",
            icon: "none",
            duration: 3000,
          });
        } else if (isEmpty(this.userInfo.openId)) {
          //"第一次验证登陆手机号"
          this.visible = true;
        } else {
          this.doPage(3, "?caseKey=weixinpay");
        }
      }
    },
    // 获取红包金额
    async getAmount() {
      const res = await request.get(wallet.HOME);
      if (res && res !== true) {
        this.$store.commit("setRedBalance", res.balance);

      }
    },
    doPage(num, parames = "") {
      let url;
      if (num === 1) {
        url = "/views/wallet/detail/index";
      }
      if (num === 2) {
        url = "/views/withdrawalrule/index";
      }
      if (num === 3) {
        url = `/views/wallet/withdrawal/index${parames}`;
      }
      Taro.navigateTo({
        url,
      });
    },
    // 统计的 红包明细页面
    handleSumDetail(index) {
      return
      let start,end = "";
      if (index == 0) {
        start = getMonth("s", 0);
        end = getMonth("e", 0);
      }
      if (index == 1) {
        start = getSeason("s");
        end = getSeason("e");
      }
      if (index == 2) {
        start = getHalfYear("s");
        end = getHalfYear("e");
      }
      if (index == 3) {
        start = getYear("s");
        end = getYear("e");
      }
      console.log(start,end,'end')
      const query = `type=sum&rewardMethodFlag=redpacket&cycleStartDate=${start}&cycleEndDate=${end}`;
      Taro.navigateTo({
        url: "/views/wallet/detail/index?" + query,
      });
    },
    handleGetSumData() {
      request
        .get(wallet.SUM_DATA, {
          rewardMethodFlag: "redpacket",
        })
        .then((res) => {
          console.log(res,'<------')
          const { scanCodeAmount, quantityAmount, displayAmount, manualAmount,withdrewAmount,writeOffAmount,balance } = res;
          this.withdrawBalance = res.withdrawBalance
          this.sumData[0].value = scanCodeAmount;
          this.sumData[1].value = quantityAmount;
          this.sumData[2].value = displayAmount;
          this.sumData[3].value = manualAmount;
          this.sumData[4].value = withdrewAmount;
          this.sumData[5].value = writeOffAmount;
          this.balance = balance
        });
    },
    // 验证当前用户有没有绑定提现手机号
    verifyBindMobile() {
      request.get(wallet.VERIFY_BIND_MOBILE).then((response) => {
        console.log(response);
        this.bindMobile = response;
      }).catch(err => {
        const { message } = err.data
        if (message == '当前微信账号不是提现绑定的微信账号!') {
          this.notAllowdCash = true
        }
      });
    },
    // 绑定手机号
    handleBindMobile() {
      Taro.showLoading({
        title: '绑定中...',
        mask: true
      })
      const userInfo = Taro.getStorageSync("userInfo") || {};
      const data = {
        withdrawPhone: this.formData.phoneCode,
        participatorCode: userInfo.participatorCode
      }
      request.post(wallet.BIND_MOBILE, data).then(response => {
        if (response) {
          Taro.hideLoading()
          this.success = true;
          this.visible = false
        }
      })
    }
  },
};
</script>
