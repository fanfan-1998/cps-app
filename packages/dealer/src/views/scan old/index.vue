<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-25 10:21:30
 * @Description: 商品扫码
-->
<template>
  <bm-layout
    class="goods-scan-wrapper"
    title="商品扫码"
    color="#fff"
    :header="true"
    :onBack="onBack"
  >
    <view class="goods-scan-box">
      <view class="goods-scan">
        <view class="goods-scan-body">
          <view class="header">
            <view class="left" @tap="() => onClick(1)"> 扫码分利规则 </view>
            <view class="right" @tap="() => onClick(2)"> 手动录入码 </view>
          </view>
          <view class="scan-view">
            <view
              :class="`scan-border ${!isWeapp && 'scan-bg'}`"
              @tap="goScancode"
            >
              <div class="line" v-if="isWeapp"></div>
              <image
                class="img top-left"
                src="../../assets/images/top-left@2x.png"
              />
              <image
                class="img top-right"
                src="../../assets/images/top-right@2x.png"
              />
              <image
                class="img bottom-left"
                src="../../assets/images/bottom-left@2x.png"
              />
              <image
                class="img bottom-right"
                src="../../assets/images/bottom-right@2x.png"
              />
              <view class="scan-text" v-if="!isWeapp"> 点击扫码 </view>
              <camera
                v-if="isWeapp"
                class="scan-camera"
                mode="scanCode"
                @error="cameraError"
                @scanCode="scancode"
                frameSize="large"
              >
              </camera>
            </view>
          </view>
          <view class="scan-tips" v-if="isWeapp"> 请将箱码或盒码置于框内 </view>
          <view class="scan-result">
            <view :class="`left ${scanResultClass}`">
              <view class="item1">
                <view class="num"> {{ scanExhibitions.boxNum }} </view>箱
                <view class="num"> {{ scanExhibitions.bottleNum }} </view>盒
              </view>
              <view class="item2">
                <view>{{ scanExhibitions.standardBox.standardUnit }}</view>
                <image
                  class="icon"
                  src="../../assets/images/activity-desc@2x.png"
                  @tap="() => onClick(3)"
                />
              </view>
            </view>
            <view v-show="scanExhibitions.rewards.length" class="right">
              <view
                v-for="(item, index) in scanExhibitions.rewards"
                :key="index"
                class="item2"
              >
                <bm-icon :type="item.icon" />
                <view class="text1">
                  {{ item.label }}
                </view>
                <view class="text2">
                  {{ item.value }}
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="goods-scan-footer">
          <view class="left" @tap="goPage(1)"> 扫码记录 </view>
          <view :class="`right ${endScanClass}`" @tap="goPage(2)">
            结束本次扫码
          </view>
        </view>
        <!-- cancelText="添加" -->
        <bm-modal
          :visible="visible"
          :height="517"
          ok-text="完成录入"
          :on-cancel="() => onModal('one', 0)"
          :on-ok="() => onModal('one', 1)"
          title="手动录入码"
        >
          <!-- <template v-slot:header>
            手动录入码<view class="delete" @tap="onDelete()">清除全部</view>
          </template> -->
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
                    <!-- <view
                      v-if="item.props.clear"
                      class="form-item-control-delete"
                    >
                      <image
                        class="icon"
                        src="../../assets/images/delete@2x.png"
                        @tap="onDelete(index)"
                      />
                    </view> -->
                  </view>
                  <!-- <view class="form-item-explain">
                <view class="form-item-explain-error">*请输入手机号</view>
              </view> -->
                </view>
              </view>
            </view>
          </view>
        </bm-modal>
        <bm-modal
          title="扫码分利规则"
          :visible="visibleRule"
          :height="458"
          :footer="false"
          :on-cancel="() => onModal('two', 0)"
        >
          <bm-table
            :columns="scanRules.columns"
            :data-source="scanRules.dataSource"
          />
        </bm-modal>
        <bm-modal
          title="标箱转换规则说明"
          :visible="conversionRule"
          :height="458"
          :footer="false"
          :on-cancel="() => onModal('three', 0)"
        >
          <bm-table
            :sort-index="false"
            :columns="conversionRules.columns"
            :data-source="conversionRules.dataSource"
          >
            <template v-slot="{ text }">
              <view v-if="Array.isArray(text)">
                <view v-for="(item, i) in text" :key="i">
                  {{ item }}
                </view>
              </view>
            </template>
          </bm-table>
        </bm-modal>
        <bm-modal
          title="提示"
          :visible="isEndScan"
          :closable="false"
          :maskClosable="false"
          okText="确定"
          :onCancel="() => onModal('four', 0)"
          :onOk="() => onModal('four', 1)"
          content="是否结束本次扫码"
        />
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "../../utils/request";
import { scan } from "../../api";
import {
  setPrecision,
  isIOS,
  getSignature,
  isEmpty,
  getUrlPrames,
} from "@/utils/common";
import { mapState } from "vuex";
import "@/utils/xback";
import "./index.scss";

import showModal from "../../utils/showModal";

const ruleItem = {
  type: "text",
  field: "value",
  value: undefined,
  // title: "",
  // validate: [{ required: true, message: "请手动输入商品条码" }],
  props: {
    placeholder: "请手动输入商品条码",
    maxlength: 20,
    clear: true,
  },
};
export default {
  name: "GoodsScan",
  components: {},
  data() {
    return {
      // isEndScan: Taro.getStorageSync("isEndScan") === true ? true : false,
      isEndScan: false,
      barCodeType: "1", // 码类型：1-箱码，2-盒码，3-盖内码
      enterType: "2", // 录入类型：1-手动，2-扫码
      scanType: "4", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
      animation: null, // 扫码动图
      innerAudioContext: null, // 扫码提示音
      visibleRule: false, // 扫码分利规则可见性
      conversionRule: false, // 标箱转换规则说明可见性
      visible: false, // 手动录入码可见性
      // 手动录入码
      rule: [ruleItem],
      // 扫码分利规则
      scanRules: {
        columns: [
          {
            width: 160,
            align: "left",
            title: "产品名称",
            dataIndex: "specialName",
          },
          {
            width: 160,
            align: "left",
            title: "扫码规则",
            dataIndex: "condition",
          },
          {
            width: 138,
            align: "left",
            title: "分利额度",
            dataIndex: "rewardData",
          },
        ],
        dataSource: [],
      },
      // 标箱转换规则说明
      conversionRules: {
        columns: [
          {
            width: 289,
            align: "left",
            title: "产品名称",
            dataIndex: "materialName",
          },
          {
            width: 289,
            align: "left",
            title: "标箱换算说明",
            dataIndex: "standardUnitDesc",
            render: true,
          },
        ],
        dataSource: [],
      },
      // 扫码信息展示
      scanExhibitions: {
        boxNum: 0, // 箱数
        bottleNum: 0, // 瓶数
        standardBox: { standardUnit: "" }, // 标箱信息
        rewards: [
          // { label: "积分", value: "898", flag: "2", icon: "bm-integration" },
          // { label: "红包", value: "2.11", flag: "1", icon: "bm-rmb" },
          // { label: "费用", value: "1.22", flag: "3", icon: "bm-rmb-circle" },
        ], // 红包积分费用
      },
      // 扫码集合code
      // recordCodes: [],
      // 扫码异常数据字典
      scanCodeException: [],
      // 获取扫码定位
      scanLocation: {
        latitude: null,
        longitude: null,
      },
      isFirstShowModal: 1,
    };
  },
  computed: mapState({
    app: (state) => state.app,
    endScanClass() {
      return this.app.scanResults.length ? "" : "disable";
    },
    scanResultClass() {
      return this.scanExhibitions.rewards.length ? "" : "left-flex";
    },
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  created() {
    const _this = this;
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
    this.getScanExhibitions();
  },
  async mounted() {
    this.animation = Taro.createAnimation({});
    this.innerAudioContext = Taro.createInnerAudioContext();

    this.getScanRules();
    this.getScanSwitchDesc();

    if (!this.isWeapp) {
      // if (!isIOS()) {
      //   await getSignature();
      // }
      await getSignature();
      // 公众号获取扫码定位
      await this.getWxJSSDK("getLocation");
    } else {
      // 小程序获取扫码定位
      Taro.getLocation({
        type: "wgs84",
        complete: this.complete,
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
        // 逆地址解析https://lbs.qq.com/service/webService/webServiceGuide/webServiceGcoder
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
      if (!this.isWeapp) {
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
      }
      // this.scan(); // 本地测试开启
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
        barCode: prames.barCode.replace(/^[^,]*(?=,),/g, '')
      };
      const res = await request.post(scan.SCANCODE, par);
      if (res) {
        if (res?.scanCodeException == "0") {
          console.log("扫码成功", res);
          this.visible = false;
          const scanResults = [...this.app.scanResults];
          if (!scanResults.some((v) => v.recordCode == res.recordCode)) {
            scanResults.push(res);
            this.$store.commit("setScanResults", [res]);
          }
          this.getScanExhibitions();
          this.getScanSwitch();
        } else {
          const title = _this.scanCodeException.find(
            (v) => v.value == res.scanCodeException
          )?.label;
          Taro.hideLoading()
          Taro.showToast({
            title,
            icon: "none",
            duration: 3000,
          });
        }
      }
    },
    // 扫码信息展示请求
    async getScanExhibitions() {
      if (this.app.scanResults.length) {
        this.scanExhibitions.boxNum = this.app.scanResults.filter(
          (v) => v.barCodeType == 1
        ).length;
        this.scanExhibitions.bottleNum = this.app.scanResults.filter(
          (v) => v.barCodeType == 2
        ).length;
        let _recordCodes = "";
        this.app.scanResults.forEach((element, i) => {
          _recordCodes += `recordCodes=${element.recordCode}${
            this.app.scanResults.length === i + 1 ? "" : "&"
            }`;
        });
        const res = await request.get(
          `${scan.SCAN_EXHIBITION}?${_recordCodes}`
        );
        let rewards =
          res && res !== true
            ? res
              .filter((v) => v.amount)
              .map((v) => {
                if (v.flag == 1) v.icon = "bm-rmb";
                if (v.flag == 2) v.icon = "bm-integration";
                if (v.flag == 3) v.icon = "bm-rmb-circle";
                return {
                  label: v.name,
                  value: v.flag == 2 ? v.amount : setPrecision(v.amount),
                  flag: v.flag,
                  icon: v.icon,
                };
              })
            : [];

        this.scanExhibitions = { ...this.scanExhibitions, rewards };
        console.log("xxxx", this.scanExhibitions);
      }
    },
    // 标箱转换请求
    async getScanSwitch() {
      let _barCodes = "";
      this.app.scanResults.forEach((element, i) => {
        _barCodes += `barCodes=${element.barCode}${
          this.app.scanResults.length === i + 1 ? "" : "&"
          }`;
      });
      const res = await request.get(`${scan.SCAN_SWITCH}?${_barCodes}`);
      this.scanExhibitions.standardBox = res && res !== true ? res : {};
    },
    // 查询标箱转换描述请求
    async getScanSwitchDesc() {
      const res = await request.get(scan.SCAN_SWITCH_DESC);
      this.conversionRules.dataSource = res && res !== true ? res : [];
    },
    async getScanRules() {
      const res = await request.get(scan.SCAN_REWARDDATA);
      this.scanRules.dataSource = res && res !== true ? res : [];
    },
    async scancode(e) {
      let barCode = e.detail.result;
      if (barCode) {
        this.scan({ barCode });
      }
    },
    cameraError(e) {
      Taro.hideLoading()
      Taro.showToast({
        title: e,
        icon: "none",
        duration: 3000,
      });
    },
    onClick(type) {
      // 扫码分利规则
      if (type === 1) {
        this.visibleRule = true;
      }
      // 手动录入码
      if (type === 2) {
        this.visible = true;
        this.enterType = "1";
        this.rule = [{ ...ruleItem, field: "value", value: undefined }];
      }
      // 标箱转换规则说明
      if (type === 3) {
        this.conversionRule = true;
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
      this.visibleRule = false;
      this.conversionRule = false;
      this.isEndScan = false;
      if (type === "one") {
        if (i) {
          const barCode = this.rule.filter((v) => v.value)[0]?.value;
          this.scan({ barCode });
        }
      }
      if (type === "four") {
        if (i) {
          this.goPage(3);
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
        Taro.navigateTo({
          url: "/views/scan/scanrecord/index",
        });
      }
      if (type === 2) {
        if (this.app.scanResults.length) {
          this.$store.commit("clearScanResults");
          Taro.redirectTo({
            url: `/views/scan/scantips/index?params=${JSON.stringify(
              this.scanExhibitions
            )}`,
          });
        }
      }
      if (type === 3) {
        this.onBack();
      }
    },
    onBack() {
      // Taro.redirectTo({
      //   url: "/pages/index/index",
      // });
      if (process.env.TARO_ENV === "weapp") {
        Taro.redirectTo({
          url: "/views/index/index",
        });
      } else {
        window.location.replace(`${window.location.origin}/dealer/index`);
      }
    },
  },
};
</script>
