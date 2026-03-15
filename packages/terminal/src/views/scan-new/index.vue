<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-23 11:42:28
 * @Description: 商品扫码
-->
<template>
  <bm-layout
    class="scan-wrapper"
    title="开箱扫码"
    :header="true"
    :onBack="onBack"
  >
    <view class="scan-box">
      <!-- <view class="manual-box" @tap="() => onClick(1)">
        <view class="left">
          手动录入码<bm-icon type="bm-a-shoudongluruma1x" />
        </view>
        <view class="right">
          <bm-icon type="bm-right-line" />
        </view>
      </view> -->
      <view class="manual-box" @tap="() => onClick(1)">
        <view class="left">
          手动录入码
          <view><bm-icon type="bm-a-shoudongluruma1x" /></view>
        </view>
      </view>
      <view class="content-box">
        <bm-detailed-list
          title="materialName"
          :data="contentData"
          :rule="contentRule"
        />
        <view class="no-scan-record" v-if="!contentData.length">
          <view class="img" />
          暂无扫码记录
        </view>
      </view>
      <view class="bm-footer-button-fixed">
        <view class="bm-button bm-button-scan" @tap="goScancode">
          开箱扫码
        </view>
        <view class="bm-button bm-button-linear" @tap="() => goPage(1)">
          提交入库
        </view>
      </view>
    </view>
    <bm-modal
      :visible="visible"
      :height="517"
      ok-text="完成录入"
      :on-cancel="() => onModal('one', 0)"
      :on-ok="() => onModal('one', 1)"
      title="手动录入码"
    >
      <view class="bm-form">
        <view v-for="(item, index) in rule" :key="index">
          <view class="form-item">
            <view class="form-item-control">
              <view class="form-item-control-row">
                <view class="form-item-control-input">
                  <view class="form-item-control-flex">
                    <input
                      type="text"
                      :maxlength="item.props.maxlength"
                      :placeholder="item.props.placeholder"
                      :value="item.value"
                      @input="(e) => handleChange(item.field, e)"
                    />
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </bm-modal>
    <bm-modal
      title="提示"
      :visible="isEndScan"
      :closable="false"
      :maskClosable="false"
      okText="确定"
      :onCancel="() => onModal('two', 0)"
      :onOk="() => onModal('two', 1)"
      content="是否结束本次扫码"
    />
    <bm-modal
      :visible="scanIsSignStatus"
      ok-text="去签署"
      :onCancel="() => onModal('three', 0)"
      :onOk="() => onModal('three', 1)"
      title="提示"
      :closable="false"
      content="您还未签署分利协议"
    />

    <redpacketDialog
      @open="handleOpen"
      @next="handleNext"
      @end="onBack"
      :visible="showDialog"
      :amount="rewardAmount"
    />
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "../../utils/request";
import { getBaseUrl } from "@/utils/common";
import { scan, agreement, wallet } from "../../api";
import { setPrecision, getSignature, isEmpty } from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";
import "./index.scss";
import redpacketDialog from "./components/redpacketdialog/index.vue";

import showModal from "../../utils/showModal";
import QQMapWX from "../../utils/qqmap-wx-jssdk.min.js";

const ruleItem = {
  type: "text",
  field: "value",
  value: "",
  props: {
    placeholder: "请手动输入录入码",
    maxlength: 50,
    clear: true,
  },
};
export default {
  name: "GoodsScan",
  components: { redpacketDialog },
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
      contentRule: [
        {
          title: "产品名称",
          field: "productName",
        },
        {
          title: "产品编码",
          field: "productCode",
        },
        {
          title: "产品数量",
          field: "productAmount",
          render(item, record, index) {
            return `${record.boxCount || 0}箱${record.bottleCount || 0}盒`;
          },
        },
        { type: "line" },
        {
          title: "箱码",
          field: "boxBarCodes",
          type: "many",
          render(item, record, index) {
            return record;
          },
        },
        {
          title: "盒码",
          field: "bottleBarCodes",
          type: "many",
          render(item, record, index) {
            return record;
          },
        },
      ],
      scanIsSignStatus: false, // 协议弹窗

      qqmapsdk: "",
      provinceCode: "5101", //省份编码
      cityCode: "", //市编码
      districtCode: "", //区编码
      provinceName: "", //省份名称
      cityName: "", //市名称
      districtName: "", //区名称

      selfLocation: {
        // 添加自己的定位点
        id: 0,
        latitude: 0,
        longitude: 0,
        width: 30,
        height: 30,
      },

      recordValue: "",
      showDialog: true,
      rewardAmount: 0,
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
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
      XBack.listen((res) => {
        console.log("XBack扫码页面-监听物理返回按钮", res);
        if (Taro.getStorageSync("isEndScan") === true) {
          showModal({
            title: "提示",
            content: "是否结束本次扫码",
            isCancelText: true,
            onOk: () => {
              Taro.setStorageSync("isEndScan", true);
              _this.goPage(3);
            },
            onCancel: () => {
              Taro.setStorageSync("isEndScan", true);
            },
          });
          Taro.setStorageSync("isEndScan", false);
        }
      });
    }
    const dictData = this.$store.state.dict.dicts;
    this.scanCodeException = dictData["scanCodeException"];
    this.getScanRecord();
  },
  async mounted() {
    if (!this.isWeapp) {
      await getSignature();
      // 公众号获取扫码定位
      // await this.getWxJSSDK("getLocation");
    } else {
      this.handleGetLocation();
      // 小程序获取扫码定位
      // Taro.onLocationChange({
      //   type: "wgs84",
      //   complete: this.complete,
      // });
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
    complete(res) {
      const _this = this;
      console.log("获取扫码定位》》》》》", res);
      var latitude = res.latitude; // 纬度，浮点数，范围为90 ~ -90
      var longitude = res.longitude; // 经度，浮点数，范围为180 ~ -180。
      var speed = res.speed; // 速度，以米/每秒计
      var accuracy = res.accuracy; // 位置精度
      if (latitude && longitude) {
        if (this.isWeapp) {
          var qqmapsdk = new QQMapWX({
            key: process.env.LOCATION_APIKEY, // 必填
          });
          qqmapsdk.reverseGeocoder({
            location: { latitude, longitude },
            complete: (res) => {
              let location = {};
              const _wsres = res?.result || {};
              if (!isEmpty(_wsres)) {
                const { address_component } = _wsres;
                location = {
                  provinceName: address_component.province,
                  cityName: address_component.city,
                  districtName: address_component.district,
                };
              }
              _this.scanLocation = {
                ...location,
                latitude,
                longitude,
              };
            },
          });
        } else {
          // 逆地址解析https://lbs.qq.com/service/webService/webServiceGuide/webServiceGcoder
          const geocoder = new qq.maps.Geocoder({
            complete: function (result) {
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
      } else {
        _this.onBack();
      }
    },
    // 获取位置信息
    handleGetLocation() {
      Taro.showLoading({
        title: "获取位置信息中...",
        mask: true,
      });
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
                Taro.hideLoading();
                // _this.goScancode();
                // _this.handleGetStore();
              }
            },
          });
        },
      });
    },

    // 调用微信公众号方法
    // getWxJSSDK(sdkName) {
    //   const _this = this;
    //   wx.ready(function () {
    //     if (sdkName === "getLocation") {
    //       wx.getLocation({
    //         type: "wgs84", // 默认为wgs84的gps坐标，如果要返回直接给openLocation用的火星坐标，可传入'gcj02'
    //         complete: _this.complete,
    //       });
    //     }
    //     if (sdkName === "scanQRCode") {
    //       wx.scanQRCode({
    //         needResult: 1, // 默认为0，扫描结果由微信处理，1则直接返回扫描结果，
    //         // scanType: ["qrCode"], // 可以指定扫二维码还是一维码，默认二者都有
    //         success: (e) => {
    //           console.log("扫码信息", e);
    //           let barCode = e.result || e.resultStr;
    //           if (barCode) {
    //             _this.scan({ barCode });
    //           }
    //         },
    //       });
    //     }
    //   });

    //   wx.error(function (res) {
    //     console.log("微信配置信息有误：", res.errMsg);
    //   });
    // },
    // 扫码
    goScancode() {
      const _this = this;
      if (this.isWeapp) {
        Taro.scanCode({
          success: (e) => {
            console.log("扫码信息", e);
            let barCode = e.result;
            if (barCode) {
              _this.scan({ barCode });
            }
          },
        });
      } else {
        this.getWxJSSDK("scanQRCode");
      }
    },
    // 判断是否签署协议
    // async scanIsSign(prames = {}) {
    //   const isSign = await request.get(agreement.SIGN_SING, prames);
    //   if (isSign) {
    //     this.scanIsSignStatus = false;
    //     return true;
    //   } else {
    //     this.scanIsSignStatus = true;
    //   }
    // },
    // 扫码
    async scan(prames = {}) {
      Taro.showLoading({
        title: "获取扫码信息中",
        mask: true,
      });
      const _this = this;
      const par = {
        ...prames,
        barcode: null, // 本地测试用码
        enterType: _this.enterType,
        // scanType: _this.scanType,
        ...this.selfLocation, // 扫码位置
        scanAction: "terminal_in_store",
        barcode: prames.barCode.replace(/^[^,]*(?=,),/g, ""),
        participatorType: "terminal",
        participatorCode:
          Taro.getStorageSync("userInfo").participatorCode,
        participatorName:
          Taro.getStorageSync("userInfo").participatorName,
      };
      console.log(par, "par");
      _this.visible = false;

      // const signRes = await this.scanIsSign(prames);
      // if(signRes) {

      // }
      // const res = await request.post(scan.SCAN_ADD, par);
      const res = await Taro.request({
        url: getBaseUrl(scan.SCAN_ADD) + scan.SCAN_ADD,
        method: "POST",
        data: par,
        header: {
          jwt: Taro.getStorageSync("userJwt"),
          userType: Taro.getStorageSync("userInfo").identityType,
        },
      });

      Taro.hideLoading();
      console.log("res", res.data.message);
      console.log("res", res.data);

      if (res.data.success) {
        const scanResults = [..._this.app.scanResults];
        if (!scanResults.some((v) => v.recordCode == res.recordCode)) {
          _this.$store.commit("setScanResults", [res]);
          this.getScanRecord();
        }
        // 获取recordCode
        let recordValue = res.data.result.recordCode;
        _this.recordValue = recordValue;
        console.log("res.result.scanCodeException", recordValue);
        if (
          res.data.result.scanCodeException == "none" &&
          res.data.result.remark === null
        ) {
          Taro.hideLoading()
          Taro.showToast({
            title: "扫码成功",
            icon: "none",
            duration: 3000,
          });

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
                  _this.rewardAmount = setPrecision(redpacketReward.number);
                  _this.showDialog = true;
                  // Taro.navigateTo({
                  //   url: `/views/scan-new/scanmiddlepage/index?reward=${redpacketReward.number}&recordCode=${recordValue}`,
                  // });
                } else {
                  // Taro.navigateTo({
                  //   url: `/views/scan-new/scan-information/index?recordCode=${recordValue}`,
                  // });
                }
              }
            });
          // Taro.navigateTo({
          //   url: `/views/scan-new/scan-information/index?recordCode=${recordValue}`,
          // });
        } else {
          Taro.hideLoading()
          Taro.showToast({
            title: res.data.result.remark,
            icon: "none",
            duration: 3000,
          });
        }
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: res.data.message,
          icon: "none",
          duration: 3000,
        });
      }
    },
    async getScanRecord() {
      if (this.app.scanResults.length) {
        console.log("this.app.scanResuluts :>> ", this.app.scanResults);
        const recordList = this.app.scanResults.map(
          (v) => v.data.result.recordCode
        );
        let str = "";

        recordList.map((v) => {
          str += v + "&";
        });

        const res = await request.get(scan.SCAN_RECORD, {
          recordCodes: str.substr(0, str.length - 1),
        });
        console.log(res, "res");
        this.contentData = res ? res : [];
      }
    },
    onClick(type) {
      // 手动录入码
      if (type === 1) {
        this.visible = true;
        this.enterType = "1";
        this.rule = [{ ...ruleItem, field: "value", value: "" }];
      }
    },
    // 手动录入码表单
    handleChange(field, e) {
      this.rule = this.rule.map((v) => {
        if (v.field === field) v.value = e.target.value;
        return { ...v };
      });
    },
    onModal(type, i, e) {
      this.visible = false;
      this.isEndScan = false;
      this.scanIsSignStatus = false;
      if (type === "one") {
        if (i) {
          const barCode = this.rule.filter((v) => v.value)[0]?.value;
          this.scan({ barCode });
        }
      }
      if (type === "two") {
        if (i) {
          this.goPage(3);
        }
      }
      if (type === "three") {
        if (i) {
          this.goPage(2);
        }
      }
    },
    // 删除录入码
    onDelete(index) {
      if (index === undefined) {
        this.rule = [];
      } else {
        this.rule = [
          ...this.rule.slice(0, index),
          ...this.rule.slice(index + 1),
        ];
      }
    },
    goPage(type) {
      if (type === 1) {
        if (this.contentData.length !== 0) {
          Taro.navigateTo({
            url: "/views/scan-new/scantips/index",
          });
        } else {
          Taro.hideLoading()
          Taro.showToast({
            title: `当前扫码列表结果为空不能入库`,
            icon: "none",
            duration: 3000,
          });
        }
      }
      if (type === 2) {
        Taro.navigateTo({
          url: "/views/agreement/index",
        });
      }
      if (type === 3) {
        this.onBack();
      }
    },
    onBack() {
      if (this.isWeapp) {
        Taro.redirectTo({
          url: "/pages/index/index",
        });
      } else {
        window.location.replace(`${window.location.origin}/terminal/index`);
      }
    },
    handleNext() {
      this.showDialog = false;
      this.goScancode();
      // Taro.navigateTo({
      //   url: `/views/scan-new/scan-information/index?recordCode=${this.recordValue}`,
      // });
    },
    // 开红包动作
    handleOpen() {
      Taro.login({}).then(async (response) => {
        const checkCode = response.code;
        console.log(checkCode)
        // const user = Taro.getStorageSync("userInfo").data.data;
        try {
          const res = await request.post(
            wallet.WITHDRAWAL,
            {
              amount: "0.3",
              checkCode: checkCode,
              caseKey: "weixinpay", // 发大大或者微信
            },
            {
              header: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
            }
          );
          console.log(res);
        } catch (e) {
          console.log(e)
          Taro.hideLoading()
          Taro.showToast({
            title: e.message || "error",
            icon: "none",
            duration: 3000,
          });
        }
      });
    },
  },
};
</script>
