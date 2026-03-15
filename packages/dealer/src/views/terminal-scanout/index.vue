<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:51:14
 * @Description: 终端扫码出库
-->
<template>
  <bm-layout class="terminal-scanout-wrapper" title="扫码出库" :header="true">
    <view class="scanout">
      <bm-scroll-view
        :filter="filter"
        :data-source-url="getUrl()"
        :default-params="params"
        :on-data-sourses="searchData"
      >
        <template v-slot="{ data }">
          <bm-detailed-list
            :data="scanrecordData"
            :rule="scanrecordRule"
            :rowCheckedData="checkedDta"
          >
            <!-- <template #rowFooter="{ dataItem }">
              <view class="button" @tap="() => btnClick(dataItem)">
                <img src="../../assets/images/add@3x.png" alt="">
              </view>
            </template> -->
            <template #footer>
              <view class="bm-footer-button-fixed">
                <!-- <view class="bm-button" @tap="() => goPage(1)">
                  终端清单
                  <view class="bm-badge__num">{{ 2 }}</view>
                </view> -->
                <view
                  class="bm-button bm-button-linear"
                  @tap="() => goScancode()"
                >
                  提交出库
                </view>
              </view>
            </template>
          </bm-detailed-list>
          <view class="no-scan-record" v-if="!scanrecordData.length">
            <view class="img" />
            暂无数据
          </view>
        </template>
      </bm-scroll-view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import QQMapWX from "../../utils/qqmap-wx-jssdk.min.js";
import {
  getScanLocation,
  startScan
} from "@/utils/common";

export default {
  name: "Scanrecord",
  components: {},
  data() {
    return {
      url: scan.DEPOT_CHECKOUT_LIST,
      params: {
        customerCode: Taro.getStorageSync("userInfo").participatorCode,
      },
      filter: [
        {
          trigger: "search",
          placeholder: "输入终端名称进行查询",
          field: "terminalName",
        },
      ],
      scanrecordData: [
        /*{
          terminalCode: 'ZD001',
          terminalName: '终端名称',
          terminalType: '1',
          info: '第七代物两夜'
        }, {
          terminalCode: 'ZD001',
          terminalName: '终端名称',
          terminalType: '1',
          info: '第七代物两夜'
        },*/
      ],
      selfLocation: {
        // 添加自己的定位点
        id: 0,
        latitude: 0,
        longitude: 0,
        width: 30,
        height: 30,
      },
      enterType: "2", // 录入类型：1-手动，2-扫码
      provinceCode: "5101", //省份编码
      cityCode: "", //市编码
      districtCode: "", //区编码
      provinceName: "", //省份名称
      cityName: "", //市名称
      districtName: "", //区名称
      scanrecordRule: [
        { title: "终端编码", field: "terminalCode" },
        { title: "终端名称", field: "terminalName" },
        {
          title: "终端类型",
          field: "terminalTypeName",
          // dictCode: "terminal_type",
        },
        {
          title: "供货关系",
          field: "info",
        },
      ],
      checkedData: {},
      checkedDta: {
        checkable: true,
        checkedIcon: process.env.IMAGES_BASE_URL +
          "/radio-checked.png",
        checkedNoneIcon: process.env.IMAGES_BASE_URL +
          "/radio-none.png",
        onChecked: (data) => {
          this.onSelect(data);
        },
        type: "radio",
      },
      hasLoaction: false,
      isNeedAutoScan: false
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  watch: {
    hasLoaction (val) {
      if(val && this.isNeedAutoScan){
        this.goScancode()
      }
    },
  },
  created() {
    // this.getData();
  },
  mounted() {
    this.handleGetLocation();
  },
  methods: {
    searchData(data) {
      // console.log("searchData>>>",data);
      if (data.length !== this.scanrecordData.length) {
        this.scanrecordData = data;
        this.scanrecordData.forEach((item) => {
          (item.info = item.supplyDescription),
            (item.terminalTypeName =
              item.terminalType === "1" ? "经销商门店" : "直营门店");
        });
      }
    },
    // 获取位置信息
    async handleGetLocation() {
      this.selfLocation = await getScanLocation();
      this.hasLoaction = true
    },
    onSelect({ checkedData, checkedKeys }) {
      this.checkedData = checkedData;
    },
    getUrl() {
      return this.url;
    },
    async getData() {
      let params = {
        // customerCode: this.$store.state.userInfo?.customerCode
        customerCode: Taro.getStorageSync("userInfo").participatorCode,
      };
      const res = await request.get(this.url, params);
      if (res.records) {
        this.scanrecordData = res.records;
      }
      this.scanrecordData.forEach((item) => {
        (item.info = item.supplyDescription),
          (item.terminalTypeName =
            item.terminalType === "1" ? "经销商门店" : "直营门店");
      });
    },
    btnClick(item) {
    },
    // 扫码
    goScancode() {
      if (!this.hasLoaction) {
        Taro.showLoading({
          title: "获取位置信息中...",
          mask: true,
        });
   
        // 获取到位置信息后，自动调起扫码
        this.isNeedAutoScan = true
        return
      }
      const _this = this;
      this.isNeedAutoScan = false
      if (this.checkedData.length) {
        if (this.isWeapp) {
          Taro.scanCode({
            success: (e) => {
              let barCode = e.result;
              if (barCode) {
                _this.scan({ barCode });
              }
            },
          });
        } else {
          this.getWxJSSDK("scanQRCode");
        }
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: "请选择门店",
          icon: "none",
          duration: 3000,
        });
      }
    },
    // 出库扫码
    async scan(prames = {}) {
      const _this = this;
      console.log(this.checkedData, 'this.checkedData')
      const checkedData = this.checkedData[0]
      const res = await startScan({
        barCode: prames.barCode,
        location: this.selfLocation,
        enterType: '2',
        scanAction: 'dealer_outbound',
        sourceType: 'terminal',
        sourceCode: checkedData.terminalCode
      })

      if (res) {
        // 获取recordCode
        let recordValue = res.recordCode
        Taro.hideLoading()
        Taro.showToast({
          title: '扫码成功',
          icon: "none",
          duration: 3000,
        })
        Taro.redirectTo({
          url: `/views/scan/scan-information/index?recordCode=${res.recordCode}&scanAction=dealer_outbound&sourceCode=${checkedData.terminalCode}`,
        });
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
  },
};
</script>
