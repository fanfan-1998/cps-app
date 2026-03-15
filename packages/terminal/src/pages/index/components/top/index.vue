<template>
  <div>
<!--    <view class="header" :style="style"></view>-->
    <div class="layout-top">
      <div class="layout-top-center">
        <div class="terminal-box flex">
          <view class="headImg"></view>
          <div class="terminal-info">
            <view class="terminal-info-title" >
              {{ terminalName || "终端名称" }}
            </view>
          </div>
        </div>
        <div class="flex">
          <div class="flex user-box">
            <view class="headImg"></view>
            <div class="user-info">
              <view class="title" >
                {{ terminalName || "张三" }}
              </view>
            </div>
          </div>
          <div class="flex user-box">
            <view class="headImg"></view>
            <div class="user-info">
              <view class="title" >
                {{ terminalName || "张三" }}
              </view>
            </div>
          </div>
        </div>
      </div>
      <view class="right-link" @tap="navPage">
        意见反馈
      </view>
      <view class="personal-btn">
        <span class="icon icon-personal" @tap="showSetting = !showSetting"></span>
      </view>
    </div>
    <bm-modal
      :visible="visible"
      :on-cancel="() => onModal('one', 0)"
      :on-ok="() => onModal('one', 1)"
      :closable="false"
      title="提示"
      content="确认退出？"
    />

    <!-- 设置 -->
    <at-action-sheet
      ref="actSheet"
      :is-opened="showSetting"
      title=""
      :onClose="() => (showSetting = !showSetting)"
    >
      <at-action-sheet-item
        v-for="option in settingOption"
        :key="option.key"
        :on-click="() => handleSwitchSetting(option)"
      >
        {{ option.title }}
      </at-action-sheet-item>
    </at-action-sheet>

    <!-- 切换终端门店 -->
    <view class="terminal-list-area" v-if="terminalDialog">
      <view class="code-container">
        <view class="header"> 切换门店 </view>
        <view class="list">
          <view
            :class="terminal.select ? 'terminal-item terminal-item-selected': 'terminal-item'"
            v-for="terminal in terminalList"
            :key="terminal.terminalCode"
            @tap.stop="handleSelectTerminal(terminal)"
          >
            {{ terminal.terminalName }}
            <view v-if="terminal.select" class="icon-check"></view>
          </view>
        </view>
        <view class="footer">
          <view class="button bm-button-linear" @tap="handleTerminalConfirm">确认</view>
        </view>
        <view class="close" @tap="terminalDialog = false"></view>
      </view>
    </view>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { login, home } from "@/api";
// import "./index.scss";
export default {
  name: "LayoutTop",
  components: {},
  props: {
    isRequest: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      currentTerminal: this.$store.state.terminalVoItem,
      visible: false,
      style: {},
      terminalList: [],
      isOpened: false,
      terminalName: "",
      terminalCode: "",

      // 防止连续请求
      hasRequest: false,
      // 设置按钮
      showSetting: false,

       // 设置选项
       settingOption: [
        {
          key: "store",
          title: "切换门店",
        },
        {
          key: "subAccount",
          title: "创建子账号",
        },
        {
          key: "logout",
          title: "退出登录",
        },
      ],
      terminalDialog: false,
      // on-click 会触发两次
      isTouched: false
    };
  },
  watch: {
    isOpened(val) {
      // console.log(val, "val");
    },
  },
  mounted() {
    const terminalList = Taro.getStorageSync("terminalList") || [];
    this.terminalList = terminalList.map(e => {
      return {
        ...e,
        select: false
      }
    })
    const user = Taro.getStorageSync("userInfo");
    if (user) {
      this.terminalName = user.participatorName;
      this.terminalCode = user.participatorCode;
    }

    Taro.getSystemInfo({
      success: (res) => {
        const { statusBarHeight } = res;
        this.style = { height: statusBarHeight + "px" };
      },
    });

    // 积分商城业务
    this.$store.commit('requestUserAddressList')
  },
  methods: {

    navPage() {
      Taro.redirectTo({
        url: '/views/feedback/index'
      })
    },
    async onModal(type, i, e) {
      if (type === "one") {
        if (i) {
          this.outLogin();
        } else {
          this.visible = false;
        }
      }
    },
    async outLogin() {
      const res = await request.post(login.LOGIN_OUT);
      if (res) {
        this.visible = false;
        this.isCps = false;
        this.$store.commit("outLogin");
        Taro.reLaunch({
          url: "/pages/login/index",
        });
      }
    },
    onOutLogin() {
      this.visible = true;
    },
    handleQuit() {
      if (this.isTouched) {
        return
      }
      this.isTouched = true
      this.showSetting = false;
      const _this = this
      Taro.showModal({
        title: "提示",
        content: "确认退出登录？",
        success: (res) => {
          if (res.confirm) {
            Taro.setStorageSync("userInfo", {});
            Taro.setStorageSync("userJwt", "");
            Taro.reLaunch({
              url: "/pages/login/index",
            });
          }
          _this.isTouched = false
        },
      });
    },
    getRequest() {
      if (this.isRequest) {
        const userInfo = Taro.getStorageSync("userInfo") || {};
        this.terminalList = userInfo.terminalVoList || [];
        // 设置默认当前终端
        this.currentTerminal =
          this.terminalList.find(
            (v) => v.terminalCode === userInfo.customerCode
          ) || {};
        if (Object.keys(this.$store.state.terminalVoItem).length !== 0) {
          this.currentTerminal = this.$store.state.terminalVoItem || {};
        }
        this.$store.commit("setTerminalVoItem", this.currentTerminal);
      }
    },
    handleSwitchTerminal(item) {
      // this.$refs.actSheet.close();
      if (this.hasRequest) {
        return;
      }
      this.hasRequest = true;
      request
        .patch(home.SWITCHTERMINAL + "?terminalCode=" + item.terminalCode, {
          terminalCode: item.terminalCode,
        })
        .then((response) => {
          this.terminalDialog = false
          this.hasRequest = false;
          const user = Taro.getStorageSync("userInfo");
          const switchTerminal = this.terminalList.find(
            (e) => e.terminalCode == item.terminalCode
          );
          if (switchTerminal) {
            // const newInfo = {
            //   ...user,
            //   participatorCode: switchTerminal.terminalCode,
            //   participatorName: switchTerminal.terminalName,
            // };
            // Taro.setStorageSync("userInfo", newInfo);
            // this.terminalName = switchTerminal.terminalName;
            Taro.hideLoading({
              noConflict: true
            });
            Taro.showToast({
              title: "门店切换成功",
              icon: "none",
              duration: 3000,
            });
            this.$emit("refresh");

          }
        })
        .catch((e) => {
          this.hasRequest = false;
        });
    },
    handleSwitch() {
      this.isOpened = !this.isOpened;
      this.showSetting = false
    },
    handleSubAccount() {
      if (this.isTouched) {
        return
      }
      this.isTouched = true
      this.showSetting = false;
      const _this = this
      Taro.navigateTo({
        url: "/views/sub-account/index",
        complete:() => {
          _this.isTouched = false
        }
      });
    },
    // 设置点击选项
    handleSwitchSetting(option) {
      this.$refs.actSheet.close();
      const { key } = option;
      // 切换门店
      if (key === "store") {
        this.terminalDialog = true
      }
      // 创建子账户
      if (key === "subAccount") {
        this.handleSubAccount();
      }
      // 退出登录
      if (key === "logout") {
        this.handleQuit();
      }
    },
    // 选择弹窗里面的门店
    handleSelectTerminal(store) {
      this.terminalList.forEach(item => {
        if (item.terminalCode != store.terminalCode) {
          item.select = false
        } else {
          store.select = !store.select
        }
      })
    },
    // 切换终端确认
    handleTerminalConfirm() {
      const selectTerminal = this.terminalList.filter(o => o.select)[0]
      if (selectTerminal) {
        this.handleSwitchTerminal(selectTerminal)
      } else {
        Taro.showToast({
          title: '请选择要切换的门店',
          icon: 'none',
          duration: 3000
        })
      }
    },
    // 更新终端信息
    updateUserInfo(terminalName) {
      this.terminalName = terminalName;
      // 积分商城 业务
      this.$store.commit('getCarList')
      this.$store.commit('requestUserAddressList')
    }
  },
};
</script>
