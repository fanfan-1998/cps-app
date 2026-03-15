<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:45:26
 * @Description: 定位地址
-->

<template>
  <bm-layout class="page-container" title="附近门店" :header="header">
    <map
      id="myMap"
      :longitude="longitude"
      :latitude="latitude"
      :markers="markers"
      :show-location="true"
      @markertap="bindmarkertap"
      @regionchange="handleMapDrag"
    />
    <view class="list-container">
      <view class="list-item" v-for="(item, index) in markers" :key="index">
        <view class="left">
          <view class="title">{{ item.title }}</view>
          <view class="address">{{ item.address }}</view>
          <view class="address">距您{{ item.distance }}米</view>
          <view
            class="address"
            @tap="handleCall(item.contactPhone)"
            v-if="item.contactPhone"
            >联系电话：
            <span class="phone-number">
              {{ item.contactPhone }}
            </span>
          </view>
        </view>

        <view class="right">
          <view class="icon" @click="handleNav(item)"></view>
          <view>线路</view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
var QQMapWX = require("../../utils/qqmap-wx-jssdk.js");
import request from "../../utils/request";
import API from "../../api/gift";

export default {
  name: "Accessorystores",
  data() {
    return {
      header: {
        type: Boolean,
        default: true,
      },
      longitude: 104.04311,
      latitude: 30.64242,
      markers: [],
      qqmapsdk: "",
      mapCtx: "",
      cityCode: "5101",
      timeout: null,
      selfLocation: {
        // 添加自己的定位点
        id: 0,
        latitude: 0,
        longitude: 0,
        width: 30,
        height: 30,
      },
      icon: require("../../assets/images/location-icon.png"),
    };
  },
  mounted() {
    this.handleGetLocation();
  },
  methods: {
    handleGetLocation() {
      const _this = this;
      Taro.getLocation({
        isHighAccuracy: true, // 开启高精度定位
        // altitude: true, // 传入 true 会返回高度信息，由于获取高度需要较高精确度，会减慢接口返回速度
        type: "gcj02", // wgs84 返回 gps 坐标，gcj02 返回可用于 openLocation 的坐标
        highAccuracyExpireTime: 3000, // 高精度定位超时时间(ms)，指定时间内返回最高精度，该值3000ms以上高精度定位才有效果
        success: function (res) {
          _this.latitude = res.latitude;
          _this.longitude = res.longitude;
          _this.selfLocation.latitude = res.latitude;
          _this.selfLocation.longitude = res.longitude;

          // this.mapCtx = Taro.createMapContext('myMap') // myMap是地图显示模块id
          _this.qqmapsdk = new QQMapWX({
            key: process.env.LOCATION_APIKEY, // 必填
          });
          // 经纬度转换成地理位置
          _this.qqmapsdk.reverseGeocoder({
            location: {
              latitude: _this.latitude, // 纬度
              longitude: _this.longitude, // 经度
            },
            success: (reverseGeocoder) => {
              const { status, result } = reverseGeocoder;
              if (status === 0) {
                const cityCode = result.ad_info.adcode || "";
                if (cityCode) {
                  _this.cityCode = cityCode.slice(0, 4);
                }
                _this.handleGetStore();
              }
            },
          });
        },
      });
    },
    // 获取门店列表
    handleGetStore() {
      const params = {
        currentLng: this.longitude,
        currentLat: this.latitude,
        distance: 10,
        cityCode: this.cityCode,
      };
      request.get(API.GET_STOTE_LIST, params).then((response) => {
        if (response) {
          this.markers = response.map((e, index) => {
            return {
              title: e.terminalName,
              id: e.terminalCode,
              latitude: e.latitude,
              longitude: e.longitude,
              address: e.terminalAddress,
              distance: e.distanceBetween,
              iconPath: process.env.IMAGES_BASE_URL + "/location-icon.png",
              width: 30,
              height: 30,
              contactPhone:
                e.contacts && e.contacts.length
                  ? e.contacts[0].contactPhone
                  : "",
            };
          });
          // this.markers.unshift(this.selfLocation);
        }
      });
    },
    // 地图标记点击事件
    bindmarkertap(e) {
      console.log(e);
    },
    // 地图移动事件
    handleMapDrag(e) {
      return;
      if (e.mpEvent.type === "end") {
        const center = e.mpEvent.detail.centerLocation;
        this.longitude = center.longitude;
        this.latitude = center.latitude;
        this.debounce(this.handleGetStore);
      }
    },
    // 防个抖
    debounce(fn) {
      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        fn();
      }, 200);
    },
    // 线路导航
    handleNav(item) {
      Taro.openLocation({
        latitude: item.latitude,
        longitude: item.longitude,
        scale: 18,
      });
    },
    // 拨打电话
    handleCall(tel) {
      wx.makePhoneCall({
        phoneNumber: tel,
        success: function () {
          console.log("拨号成功！");
        },
        fail: function () {
          console.log("拨号失败！");
        },
      });
    },
  },
};
</script>
