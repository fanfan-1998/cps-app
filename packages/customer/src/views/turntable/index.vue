<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:48:16
 * @Description:
-->
<template>
  <bm-layout title="大转盘" :header="false">
    <view class="turntable">
      <view class="content">
        <view class="fixed-warpper">
          <view class="fixed-num">
            <!-- <view class="fixed-itme">
              <view class="integral-box"
                >积分: {{ app.mallInfos.integrals.num }}</view
              >
            </view> -->
            <view class="fixed-itme">
              <view class="integral-box">剩余抽奖次数: {{ count }}</view>
            </view>
          </view>
          <view class="fixed-winrecord">
            <img class="img" :src="images.winrecord" />
            <view class="text" @tap="goPage"> 中奖记录 </view>
          </view>
        </view>
        <img class="logo-img" :src="images.logo" />
        <view class="circle-box">
          <div class="container">
            <div class="lucky-wheel">
              <div class="wheel-main">
                <div class="pointer-img"></div>
                <view class="wheel-pointer" @tap="beginRotate()"></view>
                <div class="wheel-bg" :style="rotateStyle">
                  <div class="wheel-turntable-bg"></div>
                  <div class="prize-list">
                    <div
                      class="prize-item"
                      v-for="(item, index) in prizeList"
                      :key="index"
                      :style="item.style"
                    >
                      <!-- <div class="prize-pic">
                        <img :src="item.icon" />
                      </div> -->
                      <div class="prize-type">{{ item.prizeLevelName }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="toast-box" v-if="prize">
              <view class="toast-overlay"> </view>
              <div class="toast" v-show="toastPrize">
                <div class="toast-container">
                  <img :src="images.decorate" class="toast-picture" />
                  <div class="toast-title">{{ toastTitle }}</div>
                  <view class="close" @tap="closeToast"></view>
                  <div class="toast-list">
                    <div class="title">请选择奖品</div>
                    <div
                      :class="`list-item ${
                        prizeItem.value === item.value && 'checked'
                      }`"
                      v-for="(item, index) in prize.data"
                      :key="index"
                    >
                      <view class="left" @tap="() => onChecked(item, index)">
                        <div class="circle"></div>
                      </view>
                      <div class="right">
                        {{ item.label }}<span class="span">{{ item.num }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="toast-btn">
                    <view class="toast-cancel" @tap="() => closeToast(1)">
                      选好了，下一步
                    </view>
                  </div>
                </div>
              </div>
              <!-- <div class="toast-mask" v-show="prize"></div> -->
              <div class="toast-thank" v-show="toastThank">
                <div class="toast-container">
                  <view class="close" @tap="closeToast"></view>
                  <div class="thank-text">谢谢参与</div>
                  <div class="text">感谢您的参与！</div>
                  <div class="toast-btn">
                    <view class="toast-cancel" @tap="closeToast">我知道了</view>
                  </div>
                </div>
              </div>
            </div>
            <div class="toast-box setup" v-show="isSetup">
              <view class="toast-overlay"> </view>
              <div class="toast">
                <div class="toast-container">
                  <view class="close" @tap="onCloseSetup"></view>
                  <div class="toast-title">活动奖项</div>
                  <div class="setup-list">
                    <div
                      class="list-item"
                      v-for="(item, index) in setupData"
                      :key="index"
                    >
                      <div class="title">{{ item.prizeLevelName }}</div>
                      <div class="text">
                        <div
                          class="text-item"
                          v-for="(text, textIndex) in item.prizeProductEntities"
                          :key="textIndex"
                        >
                          {{ text.productName }}
                        </div>
                      </div>
                      <img class="img" :src="item.url" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </view>
      </view>
      <view class="footer">
        <view
          class="btn"
          v-for="(btn, btnIn) in btns"
          :key="btnIn"
          @tap="onSetup"
        >
          {{ btn.label }}
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { mapState } from "vuex";
import { turntable, scan } from "@/api";
import "./index.scss";
import { isEmpty, getUrlPrames, getSignature } from "@/utils/common";
const CIRCLE_ANGLE = 360;

const config = {
  // 总旋转时间
  duration: 4000,
  // 旋转圈数
  circle: 8,
  mode: "ease-in-out",
};

export default {
  name: "Turntable",
  data() {
    return {
      images: {
        logo: process.env.IMAGES_BASE_URL + "/turntable/theme.png",
        pointer: process.env.IMAGES_BASE_URL + "/turntable/pointer.png",
        winrecord: process.env.IMAGES_BASE_URL + "/turntable/win-record.png",
        decorate: process.env.IMAGES_BASE_URL + "/turntable/decorate.png",
      },
      btns: [{ label: "活动奖项" }],
      isSetup: false, // 奖项设置状态
      count: 0, // 剩余抽奖次数
      duration: 3000, // 转盘旋转时间
      prizeList: [], // 大转盘活动列表
      prize: null, // 转到的活动
      rotateAngle: 0, // 旋转角度
      index: 0, // 转盘奖品列表下标
      setupData: [], // 奖项设置list
      // 转到活动下选择的奖品
      prizeItem: {},
      rewardActivitys: {},
      submitnum: 1,
      scanLocation: {
        latitude: null,
        longitude: null,
      },
    };
  },
  async created() {
    // 初始化一些值
    this.angleList = [];
    // 是否正在旋转
    this.isRotating = false;
    // 基本配置
    this.config = config;

    // 微信扫码
    let { type } = getUrlPrames();
    if (type === "wxScan") {
      await getSignature();
      // 公众号获取扫码定位
      await this.getWxJSSDK();
    } else {
      // 获取奖品列表
      this.initPrizeList();
    }

    // 获取积分
    this.initIntegral();
  },
  computed: mapState({
    userInfo: (state) => state.userInfo,
    app: (state) => state.app,
    rotateStyle() {
      return `
        -webkit-transition: transform ${this.config.duration}ms ${this.config.mode};
        transition: transform ${this.config.duration}ms ${this.config.mode};
        -webkit-transform: rotate(${this.rotateAngle}deg);
            transform: rotate(${this.rotateAngle}deg);`;
    },
    toastTitle() {
      return this.prize && this.prize.isPrize === 1
        ? "恭喜获得" + this.prize.prizeLevelName
        : "未中奖";
    },
    toastPrize() {
      return this.prize && this.prize.isPrize === 1;
    },
    toastThank() {
      return this.prize && this.prize.isPrize !== 1;
    },
  }),
  methods: {
    // 调用微信公众号方法
    getWxJSSDK() {
      const _this = this;
      wx.ready(function () {
        wx.getLocation({
          type: "wgs84", // 默认为wgs84的gps坐标，如果要返回直接给openLocation用的火星坐标，可传入'gcj02'
          complete: _this.complete,
        });
      });

      wx.error(function (res) {
        console.log("微信配置信息有误：", res.errMsg);
      });
    },
    complete(res) {
      const _this = this;
      console.log("获取扫码定位》》》》》", res);
      var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
      var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
      var speed = res.speed; // 速度，以米/每秒计
      var accuracy = res.accuracy; // 位置精度
      if (latitude && longitude) {
        const geocoder = new qq.maps.Geocoder({
          complete: function (result) {
            console.log("成功：》》》》》", result);
            let location = {};
            const _wsres = result?.detail || {};
            if (!isEmpty(_wsres)) {
              const { addressComponents } = _wsres;
              location = {
                provinceName: addressComponents.province,
                cityName: addressComponents.city,
                districtName: addressComponents.district,
              };
            }
            _this.scanLocation = {
              ...location,
              latitude,
              longitude,
            };
            _this.scan({ barCode: _this.app.scanInfo.barCode });
          },
        });
        var coord = new qq.maps.LatLng(latitude, longitude);
        geocoder.getAddress(coord);
      } else {
        _this.scan({ barCode: this.app.scanInfo.barCode });
      }
    },
    async scan({ barCode }) {
      const { loginUserToken, nickName } = this.userInfo;
      if (barCode) {
        const par = {
          ...this.scanLocation, // 扫码位置
          enterType: "2", // 录入类型：1-手动，2-扫码
          scanType: "4", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
          barCode,
          consumerScanCodeDto: {
            externalId: loginUserToken,
            nickname: nickName,
            participatorType: "consumer", // 参与者类型：(c-经销商，terminal-终端用户，consumer-消费者)
          },
        };
        const res = await request.post(scan.SCANCODE, par);
        this.$store.commit("setScanInfo", {
          scanResult: res && res !== true ? res : {},
        });
        this.initPrizeList();
      }
    },
    onSetup() {
      this.isSetup = true;
    },
    onCloseSetup() {
      this.isSetup = false;
    },
    // 选择奖品
    onChecked(item, index) {
      this.prizeItem = { ...item, checked: true };
      // this.prize = {
      //   ...this.prize,
      //   data: this.prize.data.map((v, i) => {
      //     if (index === i) {
      //       v.checked = !v.checked;
      //     } else {
      //       v.checked = false;
      //     }
      //     return v;
      //   }),
      // };
    },
    // 获取积分
    async initIntegral() {
      const res = await request.get(turntable.GET_BALANCE);
      this.$store.commit("setMallInfos", {
        integrals:
          res && res !== true ? { ...res, num: res.balance ?? 0 } : { num: 0 },
      });
    },
    // 获取奖品列表
    async initPrizeList() {
      // 这里可以发起请求，从服务端获取奖品列表
      // 这里使用模拟数据
      const { productCode } = this.app.scanInfo?.scanResult || {};
      const res = await request.get(turntable.PRICE_LIST, { productCode });
      if (res && res !== true) {
        this.rewardActivitys = res;
        // 获取次数
        this.getfrequency();
        const { prize, productEntities } = res;
        const data = [];
        prize.forEach((v) => {
          const grids = Number(v.grids || 1); // 奖项占的格子数
          for (var i = 0; i < grids; i++) {
            data.push({
              ...v,
              grids: 1,
              isPrize: v.prizeLevel == 1 ? 0 : 1,
              data: v.prizeProductEntities.map((item) => ({
                label: item.productName,
                value: item.productCode,
                num: v.quantity,
              })),
            });
          }
        });

        data.sort(() => {
          return Math.random() > 0.5 ? -1 : 1;
        });
        this.setupData = prize.filter((v) => v.prizeLevel > 1);
        this.prizeList = this.formatPrizeList(data); // prizeList
      }
    },
    // 格式化奖品列表，计算每个奖品的位置
    formatPrizeList(list) {
      // 记录每个奖的位置
      const angleList = [];

      const l = list.length;
      // 计算单个奖项所占的角度
      const average = CIRCLE_ANGLE / l;

      // const half = average / 2;
      const half = 0;

      // 循环计算给每个奖项添加style属性
      list.forEach((item, i) => {
        // 每个奖项旋转的位置为 当前 i * 平均值 + 平均值 / 2
        console.log("........////", { i, average, half }, i * average + half);
        const angle = -(i * average + half);
        // 增加 style
        item.style = `-webkit-transform: rotate(${angle}deg);
                      transform: rotate(${angle}deg);`;

        // 记录每个奖项的角度范围
        angleList.push(i * average + half);
      });

      this.angleList = angleList;

      return list;
    },
    // 开始抽奖
    beginRotate() {
      // 添加次数校验
      if (this.count === 0) return;
      // 这里这里向服务端发起请求，得到要获得的奖
      // 可以返回下标，也可以返回奖品 id，通过查询 奖品列表，最终得到下标

      // 随机获取下标
      // this.index = this.random(this.prizeList.length - 1);
      // 随机获取下标
      this.submitnum === 1 && this.subscript();
      this.submitnum += 1;
    },
    async subscript() {
      const { activityCode } = this.rewardActivitys;
      const { scanParticipatorCode, recordCode } =
        this.app.scanInfo?.scanResult || {};
      const res = await request.post(turntable.LOTTERY, {
        activityCode,
        activityMethodFlag: 6, // 实物抽奖
        participatorCode: scanParticipatorCode,
        actualParticipatorFlag: 3,
        participatorFlag: 3,
        rewardMethodFlag: 4,
        rewardMethodName: "赠品",
        triggerAction: activityCode,
        recordCode, // 扫码记录编码
      });
      if (res) {
        // 获取剩余抽奖次数
        this.getfrequency();
        if (res !== true) {
          const prizeLevel = res;
          this.index = this.prizeList.findIndex(
            (v) => v.prizeLevel == prizeLevel
          );
          // 减少剩余抽奖次数
          // this.count--;
          // 开始旋转
          this.rotating();
        }
      }
      this.submitnum = 1;
    },
    random(max, min = 0) {
      return parseInt(Math.random() * (max - min + 1) + min);
    },
    rotating() {
      const { isRotating, angleList, config, rotateAngle, index } = this;

      if (isRotating) return;

      this.isRotating = true;

      // 计算角度
      const angle =
        // 初始角度
        rotateAngle +
        // 多旋转的圈数
        config.circle * CIRCLE_ANGLE +
        // 奖项的角度
        angleList[index] -
        (rotateAngle % CIRCLE_ANGLE);

      this.rotateAngle = angle;

      // 旋转结束后，允许再次触发
      setTimeout(() => {
        this.rotateOver();
      }, config.duration + 1000);
    },
    rotateOver() {
      this.isRotating = false;

      this.prize = this.prizeList[this.index];

      console.log(this.prize, this.index);

      // 设置转到活动下选择的默认奖品
      if (this.prize.isPrize) {
        if (!isEmpty(this.prize.data[0])) {
          this.prizeItem = { ...this.prize.data[0], checked: true };
        }
      }
    },
    async getfrequency() {
      const { activityCode } = this.rewardActivitys;
      const { scanParticipatorCode } = this.app.scanInfo?.scanResult || {};
      if (activityCode && scanParticipatorCode) {
        const res = await request.get(turntable.GET_NUMS, {
          activityCode,
          participatorCode: scanParticipatorCode,
        });
        this.count = res && res !== true ? res.remainingCount || 0 : 0;
      }
      // const res = await request.get(turntable.GET_NUMS, {
      //   activityCode,
      //   participatorCode: scanParticipatorCode || "22172091256",
      // });

      // if (res && res !== true) {
      //   this.count = res.remainingCount;
      // }
    },
    //关闭弹窗
    async closeToast(type) {
      this.prize = null;
      if (type === 1) {
        console.log("转到活动下选择的奖品", this.prizeItem);
        const { activityCode } = this.rewardActivitys;
        const { scanParticipatorCode } = this.app.scanInfo?.scanResult || {};
        const res = await request.post(turntable.REWARD, {
          activityCode,
          participatorCode: scanParticipatorCode,
          productCode: this.prizeItem.value || this.prizeItem.productCode,
        });
        if (res) {
          Taro.navigateTo({ url: `/views/address/index?code=${res.code}` });
        }
      }
    },
    goPage() {
      Taro.navigateTo({ url: "/views/winrecord/index" });
    },
  },
};
</script>
