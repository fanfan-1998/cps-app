<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-25 10:26:30
 * @Description:
-->
<template>
  <bm-layout title="红包" :header="true">
    <div class="wallet-wrap">
      <div class="header">
        <div class="p1">
          <view @tap="() => doPage(1)">
            红包明细<bm-icon type="bm-right-line" />
          </view>
        </div>
        <div class="p2">
          <view @tap="() => doPage(2)">
            提现规则<bm-icon type="bm-right-line" />
          </view>
        </div>
        <div class="p3">
          <div class="image"></div>
        </div>
        <div class="p4">
          <label>¥</label><span>{{ app.redBalance }}</span>
        </div>
        <div class="p5">
          <!-- <div class="p5-text1">提现门槛100.00</div> -->
          <div class="p5-text2">红包余额</div>
        </div>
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
      <div class="p6">
        <view class="bm-button bm-button-linear" @tap="() => visibleModal(2)">
          提现
        </view>
      </div>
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
        :onCancel="() => onModal('four', 0)"
        :onOk="() => onModal('four', 1)"
        ok-text="重新认证"
        cancel-text="暂不认证"
      />
      <bm-modal
        :visible="visible"
        :height="440"
        :closable="false"
        :mask-closable="true"
        ok-text="确认提交"
        :on-cancel="() => onModal('one', 0)"
        :on-ok="() => onModal('one', 1)"
        title="请验证登陆手机号"
      >
        <view class="bm-form">
          <view
            v-for="(item, ruleIndex) in rule"
            :key="ruleIndex"
            class="form-item"
          >
            <view class="form-item-control">
              <view class="form-item-control-row">
                <view class="form-item-control-label"> {{ item.title }} </view>
                <view
                  :class="`form-item-control-input form-item-control-${item.type}`"
                >
                  <view class="form-item-control-flex">
                    <input
                      v-if="item.type === 'input' && item.props.type !== 'code'"
                      class="control"
                      :maxlength="50"
                      type="number"
                      :disabled="true"
                      :placeholder="item.props.placeholder"
                      :value="formData[item.field]"
                      @input="
                        (event) => handleChange({ item, ruleIndex, event })
                      "
                    />
                  </view>
                  <view
                    v-if="item.type === 'input' && item.props.type === 'code'"
                    class="form-item-control-flex"
                  >
                    <input
                      class="input-code"
                      :maxlength="6"
                      type="number"
                      :placeholder="item.props.placeholder"
                      :value="formData[item.field]"
                      @input="
                        (event) => handleChange({ item, ruleIndex, event })
                      "
                    />
                    <view class="code-text">
                      <view
                        :class="formData['phoneCode'] && 'action'"
                        v-if="!hasCode"
                        @tap="getCode"
                      >
                        获取验证码
                      </view>
                      <text v-else-if="second"> {{ second }}s </text>
                    </view>
                  </view>
                </view>
              </view>
              <view
                class="form-remarks"
                v-if="item.field === 'verificationCode'"
              >
                <span class="action">*</span
                >验证成功后，该登录手机号会绑定您的微信账号，只有您的微信账号使用
                <span class="action">{{ formData["phoneCode"] }}</span>
                手机号登录时，才能对红包余额进行提现
              </view>
            </view>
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
import { wallet, login, scan } from "@/api";
import request from "@/utils/request";
import "./index.scss";
import { mapState } from "vuex";
import { isEmpty, getUrlPrames } from "@/utils/common";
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

      rule: [
        {
          type: "input",
          field: "phoneCode",
          value: undefined,
          icon: "bm-address-book",
          validate: [
            { required: true, message: "请输入联系电话" },
            {
              pattern: /^1[23456789]\d{9}$/,
              message: "请输入正确的手机号",
            },
          ],
          props: {
            type: "phone",
            maxlength: 11,
            placeholder: "请输入联系电话",
          },
        },
        {
          type: "input",
          field: "verificationCode",
          value: undefined,
          icon: "bm-safety",
          validate: [{ required: true, message: "请输入验证码" }],
          props: {
            type: "code",
            placeholder: "请输入验证码",
          },
        },
      ],
      formData: {
        phoneCode: null,
        verificationCode: null,
      },
      // 提交成功状态
      success: false,
      image: require("../../assets/images/register/success@2x.png"),
      updateVerify: {
        msg: "",
        visible: false,
      },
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
  onShow(res) {
    (this.needSignVisible = false), //签署弹框可见性
      (this.needVerifyVisible = false), //实名认证弹框可见性
      this.isWithdrawal();
  },
  created() {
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
          window.location.replace(`${window.location.origin}/guide/index`);
        }
      });
    }

    // h5设置openId
    let obj = getUrlPrames();
    obj.openid &&
      this.$store.commit("setPublic", {
        value: obj.openid,
        field: "publicOpenId",
      });
  },
  mounted() {
    this.formData.phoneCode = this.userInfo.userPhone;
    this.getAmount();
    // this.isWithdrawal();
    // this.getStatusPrompt();
  },
  methods: {
    handleChangeCode(e) {
      this.formData = e || {};
    },
    handleChange(prames) {
      const { item, ruleIndex, event } = prames;
      this.formData[item.field] = event.target ? event.target.value : event;
    },
    getCode() {
      this.onCode({ phone: this.formData.phoneCode });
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
            Taro.hideLoading()
            Taro.showToast({
              title: "手机号不能为空",
              icon: "none",
            });
            return;
          }
          if (isEmpty(verificationCode)) {
            Taro.hideLoading()
            Taro.showToast({
              title: "验证码不能为空",
              icon: "none",
            });
            return;
          }
          // 验证码对应的手机号码是否正确
          const res = await request.post(
            wallet.REGISTER_PHONE,
            {
              phone: phoneCode,
              code: verificationCode,
              openId: this.userInfo.publicOpenId,
            },
            {
              header: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
            }
          );
          if (res) {
            this.success = true;
            // 设置openId
            this.$store.commit("setPublic", {
              value: this.userInfo.publicOpenId,
              field: "openId",
            });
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
            const user = Taro.getStorageSync("userInfo") || {};
            // console.log(user.participatorCode);
            // 开发测试/体验版 修改 isTest = true 使用测试appid , 正式版修改 isTest = false 使用正式appid
            const appid = "8205011bec51ac68";
            Taro.navigateToMiniProgram({
              appId: "wxec2c72bc84c7d865", // 测试环境用
              path: `pages/changeTrains/index?terminalCode=${user.participatorCode}&appid=${appid}`,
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
            const user = Taro.getStorageSync("userInfo") || {};
            // console.log(user.participatorCode);
            // 开发测试/体验版 修改 isTest = true 使用测试appid , 正式版修改 isTest = false 使用正式appid
            const appid = "8205011bec51ac68";
            Taro.navigateToMiniProgram({
              appId: "wxec2c72bc84c7d865", // 测试环境用
              path: `pages/changeTrains/index?terminalCode=${user.participatorCode}&appid=${appid}`,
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
          // 重新认证
          const res = await request.get(wallet.UPDATE_VERIFYURL);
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
    // 状态提示
    async getStatusPrompt() {
      const res = await request.get(wallet.APPLY_CERT);
      if (res && res !== true && res.errorMsg) {
        Taro.hideLoading()
        Taro.showToast({
          title: "该身份信息已被绑定，请更换后重新再试",
          icon: "none",
          duration: 3000,
        });
      }
    },
    async visibleModal(type) {
      this.formData.verificationCode = null;
      const { needVerify, needSign, neetCert, key } = this.canToWithdrawals;
      // 走发大大
      // if (key === "zhangfangyun") {
      // 博智税筹系统
      if (key === "taxRaise") {
        if (!needVerify) {
          // 1. 认证
          this.needVerifyVisible = true;
          return;
        } else if (neetCert) {
          // 2. 申请证书
          const res = await request.get(wallet.APPLY_CERT);
          // 2.1. 正常
          // 2.2. 异常提示信息需要调重新认证接口
          if (res && res !== true) {
          } else {
          }
        } else if (!needSign) {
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
            this.doPage(3, "?caseKey=taxRaise");
          }
        }
      }
      // 走微信
      if (key === "weixinpay") {
        if (
          !isEmpty(this.userInfo.publicOpenId) &&
          !isEmpty(this.userInfo.openId) &&
          this.userInfo.publicOpenId !== this.userInfo.openId
        ) {
          Taro.hideLoading()
          Taro.showToast({
            title: "当前微信账号不是提现绑定微信账号",
            icon: "none",
            duration: 3000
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
      const res = await request.get(scan.SCAN_CODE_REWARD);
      if (res && res !== true) {
        const redpacket = res.find((item) => item.rewardType == "redpacket");
        this.$store.commit("setRedBalance", redpacket.number);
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
  },
};
</script>
