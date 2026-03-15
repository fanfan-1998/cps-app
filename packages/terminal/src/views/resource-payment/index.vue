<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 17:31:09
 * @Description: 扫码记录
-->
<template>
  <view>
    <bm-layout class="scanrecord-wrapper" title="资源兑付" :header="true">
      <!-- <view class="scanrecord-header">
        <view :class="`switch-item ${item.className}`" v-for="(item, index) in app.switchData" :key="index">
          <view class="title">{{ item.title }}: </view>
          <view class="label">{{ item.label }}</view>
        </view>
      </view> -->

      <view class="scanrecord">
        <bm-scroll-view
          ref="scrollView"
          :data-source-url="url"
          :default-params="params"
          :filter="filter"
          :onDataSourses="getData"
          :interface-change="false"
        >
          <view
            class="data-container"
            v-for="(item, key) in scanData"
            :key="key"
          >
            <view class="data-item">
              <view class="item-title">{{ item.activityName }}</view>
              <view class="single">
                <view class="single-title">消费者昵称</view>
                <view class="single-data">{{ item.consumerName }}</view>
              </view>
              <!-- <view class="single">
                <view>消费者手机号</view>
                <view class="single-data">{{ item.consumerPhone }}</view>
              </view> -->
              <view class="single">
                <view class="single-title">{{item.goodType === 'cash_good' ? '兑付' : '奖励'}}产品</view>
                <view class="single-data">{{ item.cashGoodName }}</view>
              </view>
              <view class="single">
                <view class="single-title">{{item.goodType === 'cash_good' ? '兑付' : '奖励'}}数量</view>
                <view class="single-data">{{ item.cashAmount }}{{ item.cashMaterialName }}</view>
              </view>
              <view class="single">
                <view class="single-title">{{item.goodType === 'cash_good' ? '兑付' : '奖励'}}时间</view>
                <view class="single-data">{{ item.cashTime }}</view>
              </view>
              <view class="single">
                <view class="single-title">{{item.goodType === 'cash_good' ? '' : '关联'}}兑付编码</view>
                <view class="single-data">{{ item.cashCode }}</view>
              </view>
            </view>
          </view>
          <view class="no-scan-record" v-if="!scanData.length">
            <view class="img" />
            暂无扫码结果
          </view>
        </bm-scroll-view>
      </view>
      <bm-modal
        :visible="editData.visible"
        :height="517"
        :on-cancel="onCancel"
        :footer="false"
        title="查看"
      >
        <view class="edit-box">
          <view>{{ editData.data.remark }}</view>
        </view>
      </bm-modal>
      <view class="test">
        <view
          type="secondary"
          class="bm-button bm-button-linear"
          @tap="goScancode"
        >
          点击扫码兑付
        </view>
        <!-- <at-button type="secondary" className="btn" :on-click="goScancode">
            点击扫码兑付
          </at-button> -->
      </view>
    </bm-layout>
    <!-- 确认兑付 -->
    <at-modal :isOpened="isCheckOpened">
      <at-modal-header>确认兑付</at-modal-header>
      <at-modal-content class="check-modal">
        <view>
          <view class="info-item">
            活动名称：{{ scanResult.activityName }}
          </view>
          <view class="info-item">
            兑付商品：{{ scanResult.materialName }}
          </view>
          <view class="info-item"> 兑付数量：{{ scanResult.amount }} </view>
        </view>
      </at-modal-content>
      <at-modal-action>
        <button @click="closeModal">暂不兑付</button>
        <button @click="handleConversion">确认兑付</button>
      </at-modal-action>
    </at-modal>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import { scan, resourcePayment } from "@/api";
import request from "../../utils/request";
import { getScanLocation } from "@/utils/common";

import { setPrecision, getSignature, isEmpty } from "@/utils/common";
import { mapState } from "vuex";
import "./index.scss";

export default {
  name: "Scanrecord",
  components: {},
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;

    const _this = this;
    return {
      url: resourcePayment.SCAN_LIST,
      isCheckOpened: false,
      scanResult: {},
      scanData: [],
      params: {
        cashMonth: str,
        // status: ''
      },
      filter: [
        {
          type: "bm-picker",
          trigger: "change",
          value: str,
          field: "cashMonth",
          props: {
            mode: "date",
            fields: "month",
          },
        },
        {
          trigger: "submit",
          title: "按条件筛选",
          rules: [
            {
              type: "at-input",
              field: "activityName",
              label: "活动名称",
              value: "",
              props: {
                placeholder: "请输入活动名称查询",
              },
            },
            {
              type: "at-input",
              field: "consumerPhone",
              label: "手机号码",
              value: "",
              props: {
                placeholder: "请输入手机号码查询",
              },
            },
          ],
        },
      ],
      editData: {
        visible: false,
        data: {},
      },
      location: {},
    };
  },
  computed: mapState({
    app: (state) => state.app,
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
  }),
  async mounted() {
  },
  methods: {
    getData(data) {
      // 对data进行ID唯一性去重之后再赋值
      let arr = [];
      data.forEach((item) => {
        if (arr.length === 0) {
          arr.push(item);
        } else {
          let flag = true;
          arr.forEach((item2) => {
            if (item2.id === item.id) {
              flag = false;
            }
          });
          if (flag) {
            arr.push(item);
          }
        }
      });
      console.log(data, 'onData update')
      this.scanData = [...data];
      this.$store.commit("setScanResults", data);
    },
    onCancel() {
      this.editData.visible = false;
    },
    onClick(item, record, index) {
      this.editData = {
        visible: true,
        data: {
          remark: record.remark,
        },
      };
    },
    closeModal() {
      this.isCheckOpened = false;
    },
    // 扫码
    goScancode() {
      // 判断是否为微信小程序环境
      console.log(this.isWeapp);
      const _this = this;
      if (this.isWeapp) {
        // 当前环境为微信小程序
        Taro.scanCode({
          // 调用微信小程序扫码 API
          success: (res) => {
            console.log("扫码信息", res.result);
            this.getScanResult(res.result);
            // let barCode = res.result;
            // if (barCode) {
            //   _this.scan({ barCode }); // 调用 scan 方法进行处理
            // }
          },
        });
      }
      // else { // 当前环境不是小程序
      //   this.getWxJSSDK("scanQRCode"); // 调用 getWxJSSDK 获取 wx 对象并调用 scanQRCode 方法
      // }
    },
    // 根据扫码出的数据返回给后台获取真正的信息
    async getScanResult(data) {
      Taro.showLoading({
        title: "查询兑付信息中...",
        mask: true,
      });
      let result = await request.post(resourcePayment.SCAN_RESULT, data);
      Taro.hideLoading();
      if (result) {
        this.scanResult = result;
        const reward = result.rewardGiftMaterials;
        this.scanResult.materialName =
          reward && reward.length ? reward[0].materialName : "";
        this.scanResult.amount =
          reward && reward.length ? this.scanResult.amount + reward[0].materialUnitName : this.scanResult.amount;
        this.isCheckOpened = true;
      }

      // 弹窗询问是否确认兑付
      // Taro.showModal({
      //   title: "确认兑付",
      //   content: `兑付商品：${result.materialName} \n 兑付数量：${result.amount}`,
      //   success: function (res) {
      //     if (res.confirm) {
      //       Taro.navigateTo({
      //         url: "/views/resource-payment/scanrecord/index",
      //       });
      //     }
      //   },
      // });
    },
    async handleConversion() {
      // Taro.navigateTo({
      //   url: "/views/resource-payment/scanrecord/index",
      // });
      this.location = await getScanLocation();
      const reward = this.scanResult.rewardGiftMaterials[0];
      const data = {
        ...this.location,
        rewardGiftId: this.scanResult.rewardGiftId,
        rewardGiftInfoId: this.scanResult.id,
      };
      Taro.showLoading({
        title: "兑付中...",
        mask: true,
      });
      const response = await request.post(
        resourcePayment.PAYMENT_SCAN_OUT,
        data
      );
      Taro.hideLoading();
      if (response) {
        this.isCheckOpened = false;
        Taro.showToast({
          title: "兑付成功",
          icon: "none",
          duration: 3000,
        });
        this.$refs.scrollView.getList({current: 1, page: 1})
      }
    },
  },
};
</script>
