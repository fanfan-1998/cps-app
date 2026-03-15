<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-07 10:51:07
 * @Description: 扫码
-->

<template>
  <bm-layout class="scan-wrapper" title="大转盘" :header="false">
    <view class="scan">
      <view class="title-logo"></view>
      <view class="logo"></view>
      <view class="buttons">
        <view
          class="button-item"
          v-for="(item, index) in labels"
          :key="index"
          @tap="() => goPage(item)"
        >
          <img :class="`img${index + 1}`" :src="item.img" />
        </view>
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { getSignature, isEmpty, getUrlPrames } from "@/utils/common";
import { turntable, scan } from "@/api/index";
import "./index.scss";
import { mapState } from "vuex";
export default {
  name: "Scan",
  data() {
    return {
      labels: [
        {
          label: "中奖记录",
          path: "/views/winrecord/index?",
          img: require("../../assets/images/winrecord-btn.png"),
        },
        { label: "点击扫码", img: require("../../assets/images/scan-btn.png") },
        {
          label: "积分明细",
          path: "/views/integraldetails/index?",
          img: require("../../assets/images/integral-details.png"),
        },
      ],
      scanLocation: {
        latitude: null,
        longitude: null,
      },
    };
  },
  computed: mapState({
    userInfo: (state) => state.userInfo,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  created() {
    window.postMessage({ type: 'pageBack' }, "*");
    // this.$store.commit("setCount");
    this.$store.commit("clearScanInfo");
    // 获取积分
    this.initIntegral();
  },
  onLoad(res) {
    console.log("onLoad监听页面加载", res);
    if (res.refreshHome === "true") {
      window && window.location.reload();
    }
  },
  onShow(res) {
    console.log("onShow监听页面显示", res);
  },
  onHide(res) {
    console.log("onHide监听页面隐藏", res);
  },
  onPullDownRefresh(res) {
    console.log("onPullDownRefresh监听用户下拉动作", res);
  },
  onReady() {
    console.log("onReady监听页面初次渲染完成");
    Taro.eventCenter.trigger("onPageReady");
  },
  async mounted() {
    window.addEventListener("popstate", this.onPopstate, false);
    if (!this.isWeapp) {
      await getSignature();
      // 公众号获取扫码定位
      await this.getWxJSSDK("getLocation");
    }
  },
  destroyed() {
    if (window?.removeEventListener) {
      window.removeEventListener("popstate", this.onPopstate, false);
    }
  },
  methods: {
    onPopstate(res) {
      const { state } = res;
      console.log("消费者扫码页面-监听物理返回按钮", state);
      if (!state.idx) {
        // wx.closeWindow();
      }
    },
    // 获取积分
    async initIntegral() {
      const res = await request.get(turntable.GET_BALANCE);
      this.$store.commit("setMallInfos", {
        integrals:
          res && res !== true ? { ...res, num: res.balance ?? 0 } : { num: 0 },
      });
    },
    // 扫码
    goScancode() {
      const _this = this;
      if (!this.isWeapp) {
        this.getWxJSSDK("scanQRCode");
      } else {
        Taro.scanCode({
          success: (e) => {
            console.log("扫码信息", e);
            let barCode = e.result;
            if (barCode) {
              _this.scan({ barCode });
            }
          },
        });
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
        if (res && res !== true) {
          this.$store.commit("setScanInfo", { scanResult: res });
          Taro.navigateTo({
            url: "/views/turntable/index",
          });
        }
      }
    },
    // 调用微信公众号方法
    getWxJSSDK(sdkName) {
      const _this = this;
      wx.ready(function () {
        if (sdkName === "getLocation") {
          wx.getLocation({
            type: "wgs84", // 默认为wgs84的gps坐标，如果要返回直接给openLocation用的火星坐标，可传入'gcj02'
            complete: _this.complete,
          });
        }
        if (sdkName === "scanQRCode") {
          wx.scanQRCode({
            needResult: 1, // 默认为0，扫描结果由微信处理，1则直接返回扫描结果，
            success: (e) => {
              console.log("扫码信息", e);
              let barCode = e.result || e.resultStr;
              if (barCode) {
                const _barCode = getUrlPrames({url: barCode, name: 'barCode'}) || barCode
                _this.scan({ barCode: _barCode });
              }
            },
          });
        }
      });

      wx.error(function (res) {
        console.log("微信配置信息有误：", res.errMsg);
      });
    },
    complete(res: any) {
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
          },
        });
        var coord = new qq.maps.LatLng(latitude, longitude);
        geocoder.getAddress(coord);
      }
    },
    goPage(item) {
      if (item.path) {
        Taro.navigateTo({
          url: item.path,
        });
      } else {
        this.goScancode();
      }
    },
  },
};
</script>
