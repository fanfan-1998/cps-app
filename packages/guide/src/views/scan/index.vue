<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-25 10:26:21
 * @Description: 商品扫码
-->
<template>
  <bm-layout
    class="scan-wrapper"
    :title="headerTitle"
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
          手动录入码<bm-icon type="bm-a-shoudongluruma1x" />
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
        <view class="bm-button" @tap="goScancode"> 点击扫码 </view>
        <view class="bm-button bm-button-linear" @tap="() => goPage(1)">
          {{headerTitle === '入库扫码'? '扫码入库' : '提交出库'}}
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
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "../../utils/request";
import { scan, agreement } from "../../api";
import {
  setPrecision,
  getSignature,
  isEmpty,
} from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";
import "./index.scss";

import showModal from "../../utils/showModal";
import QQMapWX from "../../utils/qqmap-wx-jssdk.min.js";

const ruleItem = {
  type: "text",
  field: "value",
  value: undefined,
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
      scanType: "1", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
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
          field: "productName"
        },
        {
          title: "产品编码",
          field: "productCode"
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
          type: 'many',
          render(item, record, index) {
            return record;
          },
        },
        {
          title: "盒码",
          field: "bottleBarCodes",
          type: 'many',
          render(item, record, index) {
            return record;
          },
        }
      ],
      scanIsSignStatus: false, // 协议弹窗
      headerTitle: "入库扫码"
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
      /** 自动返回首页的因素问题！ */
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
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    if (Taro.getStorageSync("isDepotOut") === true) {
      this.headerTitle = '出库扫码';
      Taro.setNavigationBarTitle({
        title: '出库扫码'
      });
      this.scanType = "4";
    }
    /*if (params.pageStatus) {
      this.headerTitle = '出库扫码';
      Taro.setNavigationBarTitle({
        title: '出库扫码'
      });
      this.scanType = "4";
    }*/
    this.getScanRecord();
  },
  async mounted() {
    if (!this.isWeapp) {
      await getSignature();
      // 公众号获取扫码定位
      await this.getWxJSSDK("getLocation");
    } else {
      // 小程序获取扫码定位
      Taro.onLocationChange({
        type: "wgs84",
        complete: this.complete,
      });
    }
  },
  onHide(res) {
    if (this.isWeapp) {
      wx.offLocationChange((res) => {
        console.log(res, '取消监听实时地理位置变化事件');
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
            key: process.env.LOCATION_APIKEY // 必填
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
            }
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
            // scanType: ["qrCode"], // 可以指定扫二维码还是一维码，默认二者都有
            success: (e) => {
              console.log("扫码信息", e);
              let barCode = e.result || e.resultStr;
              if (barCode) {
                _this.scan({ barCode });
              }
            },
          });
        }
      });

      wx.error(function (res) {
        console.log("微信配置信息有误：", res.errMsg);
      });
    },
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
    async scanIsSign(prames = {}) {
      const isSign = await request.get(agreement.SIGN_SING, prames);
      if (isSign) {
        this.scanIsSignStatus = false;
        return true;
      } else {
        this.scanIsSignStatus = true;
      }
    },
    // 扫码
    async scan(prames = {}) {
      const _this = this;
      const par = {
        barCode: null, // 本地测试用码
        enterType: this.enterType,
        scanType: this.scanType,
        ...this.scanLocation, // 扫码位置
        ...prames,
        barCode: prames.barCode.replace(/^[^,]*(?=,),/g, ''),
        participatorType: 'c'
      };
      _this.visible = false;

      // const signRes = await this.scanIsSign(prames);
      // if(signRes) {

      // }
      const res = await request.post(scan.SCANCODE, par);
      if (res && res !== true) {
        const scanResults = [..._this.app.scanResults];
        if (!scanResults.some((v) => v.recordCode == res.recordCode)) {
          _this.$store.commit("setScanResults", [res]);
          this.getScanRecord();
        }
        if (res.scanCodeException != "0") {
          const title = _this.scanCodeException.find(
            (v) => v.value == res.scanCodeException
          )?.label;
          Taro.hideLoading()
          Taro.showToast({
            title,
            icon: "none",
            duration: 3000,
          });
        } else {
          this.getScanRecord();
        }
      }
    },
    async getScanRecord() {
      if (this.app.scanResults.length) {
        const recordList = this.app.scanResults.map(v => v.recordCode);
        let str = '';
        recordList.map(v => {
          str += 'recordCodes='+v+'&'
        })
        const res = await request.get(scan.SCAN_RECORD, str.substr(0,str.length-1));
        this.contentData = res && res !== true ? res : [];
      }
    },
    onClick(type) {
      // 手动录入码
      if (type === 1) {
        this.visible = true;
        this.enterType = "1";
        this.rule = [{ ...ruleItem, field: "value", value: undefined }];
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
      // contentData
      if (type === 1) {
        if (this.contentData.length !== 0) {
          if (Taro.getStorageSync("isDepotOut") === true) {
            Taro.setStorageSync("isDepotOut", false);
          }
          Taro.navigateTo({
            url: "/views/scan/scantips/index",
          });
        } else {
          Taro.hideLoading()
          Taro.showToast({
            title: `当前扫码列表结果为空不能${this.headerTitle === '出库扫码'? '出库': '入库'}`,
            icon: 'none',
            duration: 3000
          })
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
        window.location.replace(`${window.location.origin}/guide/index`);
      }
    },
  },
};
</script>
