<template>
  <bm-layout title="我的" :header="true" :is-bg-color="true" :visible="true" class-name="index-page">
    <div class="mine-page">
      <!-- <div class="button-box">
        <div @click="showTerminalBox = true">切换门店</div>
        <div @click="goPage('/views/shop-assistant/index')">店员管理</div>
        <div @click="goPage('/pages/login/index')">切换账号</div>
        <div @click="goPage('/views/forgotpassword/index')">修改密码</div>
      </div> -->
      <div class="tabpage">
        <div class="list" v-for="(item, index) in tabPageList" @click="tabclick(item)">
          <div class="flex-center">
            <div class="txt1">{{ item.text }}</div>
            <div class="txt2">点击进入</div>
          </div>
          <image class="icon" :src="item.icon" />
        </div>
      </div>
      <div class="tab-box">
        <div v-for="i in tabs" :class="{ checked: i.value === activateName, 'item-tab': true }"
          @click="activateName = i.value">
          {{ i.label }}
        </div>
      </div>

      <!-- 基本信息 -->
      <div class="info-content" v-if="activateName === '1'">
        <div class="card">
          <div>
            <span class="label">终端编码</span><span class="value">{{ userInfo.terminalCode }}</span>
          </div>
          <div>
            <span class="label">终端名称</span><span class="value">{{ userInfo.terminalName }}</span>
          </div>
          <div>
            <span class="label">终端类型</span><span class="value">{{
              userInfo.terminalType === "1" ? "经销商门店" :
                userInfo.terminalType === "2" ? "直营药房" :
                  userInfo.terminalType === "3" ? "商超/商厦门店" :
                    userInfo.terminalType === "4" ? "单体门店" :
                      userInfo.terminalType === "5" ? "直营专卖店" : ""
            }}</span>
          </div>
          <div>
            <span class="label">所属渠道</span><span class="value">{{ userInfo.channel }}</span>
          </div>
        </div>
        <div class="card">
          <div>
            <span class="label">联系人姓名</span><span class="value">{{ userInfo.shopkeeperName }}</span>
          </div>
          <div>
            <span class="label">联系人电话</span><span class="value">{{ userInfo.shopkeeperPhone }}</span>
          </div>
        </div>
      </div>

      <!-- 证件信息 -->
      <div class="info-content" v-if="activateName === '2'">
        <!--        <div class="card">-->
        <!--          <div>-->
        <!--            <span class="label">身份证姓名</span-->
        <!--            ><span class="value">{{ userInfo.userName || "" }}</span>-->
        <!--          </div>-->
        <!--          <div>-->
        <!--            <span class="label">身份证号码</span-->
        <!--            ><span class="value">{{ userInfo.identityCardNumber || "" }}</span>-->
        <!--          </div>-->
        <!--          <div>-->
        <!--            <span class="label">身份证图片</span-->
        <!--            ><img-->
        <!--              v-if="userInfo.identityCardPicture"-->
        <!--              :src="baseUrl + userInfo.identityCardPicture + '.id'"-->
        <!--              alt=""-->
        <!--            />-->
        <!--          </div>-->
        <!--        </div>-->

        <div class="card">
          <div>
            <span class="label">营业执照注册号</span><span class="value">{{
              userInfo.licenseRegisterNumber || ""
              }}</span>
          </div>
          <div>
            <span class="label">营业执照企业名称</span><span class="value">{{ userInfo.licenseFirmName || "" }}</span>
          </div>
          <div>
            <span class="label">营业执照法人姓名</span><span class="value">{{ userInfo.licensePersonName || "" }}</span>
          </div>
          <div>
            <span class="label">营业执照照片</span><img v-if="userInfo.licenseImagePath"
              @click="previewImage(baseUrl + userInfo.licenseImagePath + '.id')"
              :src="baseUrl + userInfo.licenseImagePath + '.id'" alt="" />
          </div>
        </div>

        <div class="card">
          <div>
            <span class="label">食品经营许可证</span><span class="value">{{ userInfo.foodBusinessLicense }}</span>
          </div>
          <div>
            <span class="label">食品经营许可证照片</span><img
              @click="previewImage(baseUrl + userInfo.foodBusinessLicenseNumber + '.id')"
              v-if="userInfo.foodBusinessLicenseNumber" :src="baseUrl + userInfo.foodBusinessLicenseNumber + '.id'"
              alt="" />
          </div>
        </div>

        <div class="card">
          <div>
            <span class="label">药品经营许可证</span><span class="value">{{ userInfo.drugDistributionLicense }}</span>
          </div>
          <div>
            <span class="label">药品经营许可证照片</span><img
              @click="previewImage(baseUrl + userInfo.drugDistributionLicenseNumber + '.id')"
              v-if="userInfo.drugDistributionLicenseNumber"
              :src="baseUrl + userInfo.drugDistributionLicenseNumber + '.id'" alt="" />
          </div>
        </div>
      </div>

      <!-- 供货信息 -->
      <div class="info-content" v-if="activateName === '3'">
        <div class="card" v-for="(i, index) in userInfo.supplys">
          <div class="title">
            <span class="label">供货信息{{ index + 1 }}</span>
          </div>
          <div>
            <span class="label">上级供货商</span><span class="value">{{ i.customerName }}</span>
          </div>
          <div>
            <span class="label">业务员名称</span><span class="value">{{ i.userName }}</span>
          </div>
          <div><span class="label">供货产品</span></div>
          <div>
            <div class="table-product">
              <div class="table-product_head row">
                <div>产品系列</div>
                <div>产品编码</div>
                <div>产品名称</div>
              </div>
              <div class="table-product_row row" v-for="k in i.details">
                <div>
                  {{
                    k.materialDetailVoList && k.materialDetailVoList.length > 0
                      ? k.materialDetailVoList[0].productLevelName
                      : ""
                  }}
                </div>
                <div>{{ k.code }}</div>
                <div>{{ k.name }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 终端列表 -->
      <bm-popup :onClose="() => (showTerminalBox = false)" height="50vh" :visible="showTerminalBox">
        <view style="color: #797979; margin-bottom: 10px">选择需要切换的终端</view>
        <scroll-view :scroll-y="true" scroll-with-animation style="height: 40vh" :scroll-top="0" :lower-threshold="50"
          :upper-threshold="50">
          <view class="item-terminal-box" v-for="(i, index) in terminalList" :key="i.terminalCode || index" @tap="checkTerminal(i)">
            <view>
              <view class="item-head">{{ i.terminalName }}</view>
              <view>{{ i.terminalCode }}</view>
            </view>
            <view v-if="oldTerminalCode !== i.terminalCode">
              <view class="button-sxg">选择</view>
            </view>
          </view>
        </scroll-view>
      </bm-popup>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "../../utils/request";
import login from "../../api/login";
import { getBaseUrl } from "util";
export default {
  name: "index",
  data() {
    return {
      activateName: "1",
      tabs: [
        {
          label: "基础信息",
          value: "1",
        },
        {
          label: "证件信息",
          value: "2",
        },
        {
          label: "供货信息",
          value: "3",
        },
      ],
      userInfo: {}, // 用户信息
      showTerminalBox: false, // 终端列表弹窗
      terminalList: [], // 终端列表
      oldTerminalCode: "", // 当前选择的终端
      baseUrl: getBaseUrl() + "/crm-venus/v1/venus/images/",
      tabPageList: [
        {
          text: "切换门店",
          icon: require("../../assets/images/icon0.png"),
          type: 1,
          url: "",
        },
        {
          text: "店员管理",
          icon: require("../../assets/images/icon1.png"),
          url: "/views/shop-assistant/index",
          type: 2,
        },
        {
          text: "切换账号",
          icon: require("../../assets/images/icon2.png"),
          url: "/pages/login/index",
          type: 2,
        },
        {
          text: "修改密码",
          icon: require("../../assets/images/icon3.png"),
          url: "/views/forgotpassword/index",
          type: 2,
        },
        {
          text: "扫码枪",
          icon: require("../../assets/images/icon0.png"),
          type: 2,
          url: "/views/bluetooth/index",
        },
      ],
      openRequest: true,
    };
  },
  onShow() {
    this.oldTerminalCode = Taro.getStorageSync("terminalVoItem").terminalCode;
    this.getUserTerminalList();
    this.getUserInfo();
  },
  created() { },
  methods: {

    previewImage(url) {
      wx.previewImage({
        urls: [url],
      })
    },

    /**
     * 跳转页面
     */
    goPage(url) {
      Taro.navigateTo({
        url,
      });
    },
    tabclick(e) {
      const { type, url } = e;
      if (type === 1) {
        this.showTerminalBox = true;
      } else {
        this.goPage(url);
      }
    },
    /**
     * 获取用户信息
     * @returns {Promise<void>}
     */
    async getUserInfo() {
      const res = await request.get(
        "/crm-cps-mobile/v1/mobile/personalCenter/findAccountBaseInfo",
        { terminalCode: this.oldTerminalCode }
      );
      this.userInfo = res || {};
    },

    /**
     * 切换终端
     * @param terminal
     * @returns {Promise<void>}
     */
    async checkTerminal(terminal) {
      if (!this.openRequest) return;
      this.openRequest = false;
      Taro.showLoading({ title: "加载中..." })
      try {
        await request.post(
          `/crm-cps-mobile/v1/mobile/personalCenter/changeTerminal?terminalCode=${terminal.terminalCode}`,
          { terminalCode: terminal.terminalCode }
        );

        Taro.setStorageSync("terminalVoItem", terminal);

        await this.reFresh(terminal);
      } finally {
        this.showTerminalBox = false;
        setTimeout(() => {
          this.openRequest = true;
        }, 200)
      }
    },

    /**
     * 更新用户信息
     * @param terminal
     * @returns {Promise<void>}
     */
    async reFresh(terminal) {
      wx.login({
        async success(res) {
          const { code } = res;
          Taro.showLoading({ title: "获取登录信息..." })
          const userInfo = await request.form(
            login.LOGIN_PHONE,
            { type: 7, checkCode: code },
            {},
            "terminal"
          );
          const { jwt: loginUserToken, identityType } = userInfo;
          Taro.setStorageSync("userJwt", loginUserToken);
          Taro.setStorageSync("userType", identityType);
          Taro.setStorageSync("userInfo", userInfo);
          Taro.setStorageSync("terminalVoItem", terminal);
          Taro.hideLoading()
          Taro.switchTab({
            url: "/pages/index/index",
          });
        },
      });
    },

    /**
     * 获取终端列表
     */
    async getUserTerminalList() {
      const userPhone =
        Taro.getStorageSync("userInfo").userPhone ||
        Taro.getStorageSync("terminalUserInfo").userPhone;
      const res = await request.get(
        "/crm-mdm/v1/terminalUser/terminalUser/findByUserPhone",
        {
          userPhone: userPhone,
        }
      );
      if (res.terminalList) {
        this.terminalList = res.terminalList;
        Taro.setStorageSync("terminalList", res.terminalList || []);
      }
    },
  },
};
</script>

<style scoped></style>
