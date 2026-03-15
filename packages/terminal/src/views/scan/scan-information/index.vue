<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-23 11:41:49
 * @Description: 商品扫码结果
-->
<template>
  <bm-layout>
    <view class="scan-view" @tap="goScancode"> 点击扫码 </view>
    <!-- <view class="scan-view-info">
      点击进行箱码或盒码的扫码
    </view> -->
    <view class="scan-info">
      <view class="unit-number">
        <view class="red-info">
          {{ caseData }}
        </view>
      </view>
      <view class="scan-rebate">
        <view class="item" v-for="(item, index) in scanRebate" :key="index">
          <view class="item-icon">
            <view :class="item.className"></view>
            <view>{{ item.name }}</view>
          </view>
          <view>{{ item.value }}</view>
        </view>
      </view>
    </view>
    <view class="buttom-box">
      <view class="buttom left">扫码记录</view>
      <view class="buttom right" @tap="endScan">结束本次扫码</view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "../../../utils/request";
import { scan, agreement } from "../../../api";
import {
  getBaseUrl,
  setPrecision,
  getSignature,
  isEmpty,
} from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";
import "./index.scss";

import showModal from "../../../utils/showModal";
import QQMapWX from "../../../utils/qqmap-wx-jssdk.min.js";

const ruleItem = {
  type: "text",
  field: "value",
  value: "",
  props: {
    placeholder: "请手动输入录入码",
    maxlength: 20,
    clear: true,
  },
};
export default {
  name: "GoodsScan",
  components: {},
  data() {
    return {
      isEndScan: false,
      barCodeType: "1", // 码类型：1-箱码，2-盒码，3-盖内码
      enterType: "2", // 录入类型：1-手动，2-扫码
      // scanType: "1", // 扫码类型：1-商品商品入库，2-开单，3-抽奖，4-出库
      visible: false, // 手动录入码可见性
      // 手动录入码
      rule: [ruleItem],
      // 获取扫码定位
      scanLocation: {
        latitude: null,
        longitude: null,
      },
      // 扫码异常数据字典
      scanCodeException: [],
      isFirstSubmit: true,
      // 扫码记录数据
      contentData: [],
      scanRebate: [
        {
          rewardType: "redpacket",
          className: "red-packet",
          name: "红包",
          value: "0.00",
        },
        {
          rewardType: "cost",
          className: "cost",
          name: "费用",
          value: "0.00",
        },
        {
          rewardType: "integral",
          className: "integral",
          name: "积分",
          value: "0.00",
        },
      ],
      caseData: "",

      qqmapsdk: "",
      provinceCode: "5101", //省份编码
      cityCode: "", //市编码
      districtCode: "", //区编码
      provinceName: "", //省份名称
      cityName: "", //市名称
      districtName: "", //区名称
      recordCode: "",
      selfLocation: {
        // 添加自己的定位点
        id: 0,
        latitude: 0,
        longitude: 0,
        width: 30,
        height: 30,
      },

      scanAction: "terminal_in_store",
      codeList: [],
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  onLoad(option) {
    // this.getRebateInfo(option.recordCode)
    // this.getCaseInfo(option.recordCode)
    this.handleStoreCode(option.recordCode);
    this.scanAction = option.scanAction ? option.scanAction : "terminal_in_store";
  },
  created() {
    const _this = this;
    if (!this.isWeapp) {
      window.history.pushState(
        {
          title: "title",
          url: "#",
          idx: 0,
        },
        "title",
        "#"
      );
    }
  },
  async mounted() {
    if (!this.isWeapp) {
    } else {
      this.handleGetLocation();
    }
  },
  onHide(res) {
    if (this.isWeapp) {
      wx.offLocationChange((res) => {
        console.log(res, "取消监听实时地理位置变化事件");
      });
    }
  },
  methods: {
    // 扫码
    goScancode() {
      const _this = this;
      if (this.isWeapp) {
        Taro.scanCode({
          success: (e) => {
            let barCode = e.result;
            if (barCode) {
              _this.scan({ barCode });
            }
          },
        });
      }
      // else {
      //   this.getWxJSSDK("scanQRCode");
      // }
    },
    // 扫码
    async scan(prames = {}) {
      Taro.showLoading({
        title: "获取扫码信息中",
        mask: true,
      });
      const user = Taro.getStorageSync("userInfo");
      const _this = this;
      const par = {
        ...prames,
        barcode: null, // 本地测试用码
        enterType: _this.enterType,
        // scanType: _this.scanType,
        ...this.selfLocation, // 扫码位置
        scanAction: this.scanAction,
        barcode: prames.barCode.replace(/^[^,]*(?=,),/g, ''),
        participatorType: 'terminal',
        participatorCode: user.participatorCode,
        participatorName: user.participatorName,
      };
      _this.visible = false;

      // const signRes = await this.scanIsSign(prames);
      // if(signRes) {

      // }
      // const res = await request.post(scan.SCAN_ADD, par);
      const res = await request.post(getBaseUrl(scan.SCAN_ADD) + scan.SCAN_ADD, par);
      Taro.hideLoading();
      if (res) {
        const scanResults = [..._this.app.scanResults];
        if (!scanResults.some((v) => v.recordCode == res.recordCode)) {
          _this.$store.commit("setScanResults", [res]);
          //物资接口暂时不需要
          // this.getScanRecord();
        }
        // 获取recordCode
        let recordValue = res.recordCode
        if (res.scanCodeException == "none" && res.remark == null) {
          Taro.hideLoading()
          Taro.showToast({
            title: "扫码成功",
            icon: "none",
            duration: 3000,
          });
          this.handleStoreCode(recordValue);

          // 查询红包情况，是否跳转红包中转页面
          request
            .get(scan.SCAN_REBATE, {
              recordCodes: recordValue,
            })
            .then((redpacket) => {
              if (redpacket && redpacket.length) {
                const redpacketReward = redpacket.find(
                  (r) => r.rewardType == "redpacket"
                );
                if (
                  redpacketReward &&
                  redpacketReward.number &&
                  redpacketReward.number > 0
                ) {
                  Taro.navigateTo({
                    url: `/views/scan/scanmiddlepage/index?reward=${redpacketReward.number}&recordCode=${recordValue}&back=true`,
                  });
                }
              }
            });

          // this.getRebateInfo(recordValue)
          // this.getCaseInfo(recordValue)
        } else {
          Taro.hideLoading()
          Taro.showToast({
            title: res.remark,
            icon: "none",
            duration: 3000,
          });
        }
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: res.message,
          icon: "none",
          duration: 3000,
        });
      }
    },

    // 获取位置信息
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
              console.log("reverseGeocoder", reverseGeocoder);
              const { status, result } = reverseGeocoder;
              if (status === 0) {
                const cityCode = result.ad_info.adcode || "";
                const districtCode = result.ad_info.district || "";
                const provinceCode = result.ad_info.city_code || "";
                _this.selfLocation = {
                  ..._this.selfLocation,
                  provinceName: result.address_component.province,
                  cityName: result.address_component.city,
                  districtName: result.address_component.district,
                  provinceCode: result.ad_info.phone_area_code,
                  cityCode: result.ad_info.city_code,
                  districtCode: result.ad_info.adcode,
                };

                if (provinceCode) {
                  _this.provinceCode = provinceCode.slice(0, 4);
                }
                // _this.handleGetStore();
              }
            },
          });
        },
      });
    },
    // 返利信息
    async getRebateInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_REBATE, {
        recordCodes: this.codeList.join(","),
      });
      // let rebateInfo = Taro.getStorageSync('rebateInfo') ? Taro.getStorageSync('rebateInfo') : [];
      // console.log('res :>> ', res);
      // // 拿到本地存储的值或者新建本地存储
      // if (rebateInfo.length == 0) {
      //   rebateInfo = res;
      // } else {
      //   rebateInfo.forEach((item) => {
      //     res.forEach((item2) => {
      //       if (item.rewardType == item2.rewardType) {
      //         item.number += item2.number;
      //       }
      //     })
      //   })
      // }
      if (res) {
        _this.scanRebate.forEach((item2) => {
          const reward = res.find((r) => r.rewardType === item2.rewardType);
          if (reward) {
            item2.value = setPrecision(reward.number || 0);
          }
        });
      }
      // Taro.setStorageSync('rebateInfo', rebateInfo);
    },
    // 箱盒信息
    async getCaseInfo(recordCode) {
      const _this = this;
      const res = await request.get(scan.SCAN_CASE, {
        recordCodes: this.codeList.join(","),
        // recordCodes: "SR2023060200000557"
      });
      // let caseInfo = Object.keys((Taro.getStorageSync('caseInfo'))).length !== 0 ? Taro.getStorageSync('caseInfo') : {};

      // // 拿到本地存储的值或者新建本地存储
      // if (Object.keys(caseInfo).length === 0) {
      //   caseInfo = res;
      // } else {
      //   const result = {}
      //   for (const key in caseInfo) {
      //     if (caseInfo.hasOwnProperty(key)) {
      //       result[key] = caseInfo[key] + (res[key] || 0)
      //     }
      //   }
      //   for (const key in res) {
      //     if (res.hasOwnProperty(key) && !result.hasOwnProperty(key)) {
      //       result[key] = res[key]
      //     }
      //   }
      //   console.log('result :>> ', result);
      //   caseInfo=result
      // }
      if (res) {
        let temp = this.unitRegular(res);
        let tempCase = "";
        temp.forEach((item) => {
          tempCase += item;
        });
        this.caseData = tempCase;
      }
      // Taro.setStorageSync('caseInfo', caseInfo);
    },

    // 正则匹配产品数
    unitRegular(res_unit) {
      let _this = this;
      // 定义正则表达式，匹配“码”之前的文字
      let regex = /(.+)(码)/;
      // 遍历 data 中的每一项
      let result = Object.keys(res_unit).map((key) => {
        // 匹配“码”之前的文字
        let value = res_unit[key];
        let unitName = key.match(regex)[1];
        return `${value}${unitName}`;
      });
      return result;
    },

    // 结束扫码
    endScan() {
      Taro.setStorageSync("caseInfo", this.caseInfo);
      Taro.setStorageSync("rebateInfo", this.scanRebate);
      Taro.removeStorageSync("scanCodeList");
      Taro.navigateTo({
        url: "/views/scan/scantips/index",
      });
    },
    // 存储码信息
    handleStoreCode(code) {
      const storageCode = Taro.getStorageSync("scanCodeList");
      let codeArr = [...this.codeList, code];
      if (storageCode && storageCode.length) {
        codeArr = [...codeArr, ...storageCode];
      }
      codeArr = [...new Set(codeArr)];
      this.codeList = codeArr;
      console.log(this.codeList);
      Taro.setStorageSync("scanCodeList", codeArr);
      this.getRebateInfo(code);
      this.getCaseInfo(code);
    },
  },
};
</script>
