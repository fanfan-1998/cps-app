<!--
 * @Author: Tang Hao
 * @Date: 2024-02-28 11:46:29
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-03-13 09:52:24
 * @Description:
-->
<template>
  <bm-layout title="商品入库" header class="mutiple-scan-page">
    <view class="input-code" @click="handleShowInputDialog">手动录入码</view>

    <camera
      class="camera-content"
      mode="scanCode"
      device-position="back"
      @error="handleError"
      @scancode="handleTakeScanCode"
    ></camera>

    <!-- <view class="display-content" v-if="scanInfos && this.scanInfos.length"> -->
    <view class="display-content">
      <!-- 当前扫码商品 -->
      <view class="current-goods">
        <view> 当前扫码商品：{{ scanInfos[0]?.productName || "-" }} </view>
        <view> 当前扫码类型：{{ scanInfos[0]?.codeTypeName || "-" }} </view>
      </view>

      <!-- 所有扫码商品 -->
      <view class="all-scan-goods">
        <view class="header">
          <span>入库商品</span>
          <span>数量</span>
        </view>
        <view class="goods-content">
          <view
            class="goods-item"
            v-for="(item, index) in scanInfosSum"
            :key="index"
          >
            <span> {{ item.productName }}</span>
            <span> {{ item.number + item.codeTypeName }}</span>
          </view>
        </view>
      </view>
      <view @tap="handleShowReward" class="bm-button bm-button-linear">
        结束入库
      </view>
    </view>

    <!-- 结束弹窗 -->
    <view class="finish-dialog" v-if="showRewardDialog">
      <view class="finish-content">
        <image
          mode="widthFix"
          class="image"
          :src="imagesBaseUrl + '/scan-success@2x.png'"
        />
        <view class="title"> 本次成功入库 </view>
        <view class="box-info"> {{ caseData }} </view>
        <view class="scan-rebate">
          <view class="item" v-for="(item, index) in scanRebate" :key="index">
            <view class="item-icon">
              <view :class="item.className"></view>
              <view>{{ item.name }}</view>
            </view>
            <view>{{ item.value }}</view>
          </view>
        </view>
        <view @tap="handleClose" class="bm-button bm-button-linear">
          完成入库
        </view>
      </view>
    </view>

    <!-- 扫码二次验证 输入二维码弹窗 -->
    <bm-modal
      :visible="verifyCode"
      :height="260"
      :closable="false"
      :mask-closable="false"
      ok-text="确认提交"
      :on-ok="handleSubmit"
      title="扫码验证"
    >
      <view class="verify-code">
        <view class="form-item-control-flex">
          <input
            class="control"
            placeholder="请输入验证码"
            :value="code"
            @input="(event) => handleChange(event)"
          />
        </view>
        <view class="form-remarks">
          当出现此弹窗时，我们需要对扫码商品的二维码进行校验，
          请输入商品二维码下方的验证码，以参加后续抽奖。
        </view>
      </view>
    </bm-modal>

    <!-- 手动录入码信息 -->
    <bm-modal
      :visible="inputDialog"
      :height="160"
      :closable="false"
      :mask-closable="false"
      ok-text="确认提交"
      :on-ok="handleCodeSubmit"
      :on-cancel="() => inputDialog = false"
      title="手动录入"
    >
      <view class="verify-code">
        <view class="form-item-control-flex">
          <input
            class="control"
            placeholder="请输入码信息"
            :value="inputContent"
            @input="(event) => handleInputChange(event)"
          />
        </view>
      </view>
    </bm-modal>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { scan, agreement } from "@/api";
import {
  getUrlPrames,
  getScanLocation,
  startScan,
  multipleScan,
  scanSecondVerify,
  setPrecision,
} from "@/utils/common";
import "./index.scss";
export default {
  name: "Index",
  components: {},
  data() {
    return {
      imagesBaseUrl: process.env.IMAGES_BASE_URL,

      // 码信息
      barCode: "",
      verifyCode: false, // 码的二次验证
      selfLocation: {},
      code: "", // 二次验证验证码
      canScan: true, // 扫码间隔控制
      scanSuccessCode: [], // 已经扫码成功了的码儿
      repeatScanTips: false, // 已经扫码成功了的码儿 是否一直提示

      // 扫码信息合计
      scanInfos: [],
      // 扫码数量统计合计
      scanInfosSum: [],
      // 结束扫码弹窗
      showRewardDialog: false,
      caseData: "0箱0盒",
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
          value: "0",
        },
      ],
      // 手动输入码
      inputContent: "",
      inputDialog: false,
    };
  },
  mounted() {
    this.ctx = wx.createCameraContext();
    this.handleGetLocation();
  },

  methods: {
    // 获取位置信息
    async handleGetLocation() {
      this.selfLocation = await getScanLocation();
    },
    // 输入事件
    handleChange(event) {
      this.code = event.target ? event.target.value : event;
    },
    // 验证二次验证
    handleSubmit() {
      if (!this.code.length) {
        Taro.showToast({
          title: "验证码不能为空",
          icon: "none",
        });
        return;
      }
      startScan(
        {
          authCode: this.code,
          barCode: this.barCode,
          location: this.selfLocation,
        },
        this.whitoutReward
      );
    },
    // 没有奖励的时候返回上一页面
    whitoutReward() {
      Taro.navigateBack();
    },
    // 相机失败
    handleError(e) {
      Taro.showToast({
        title: "相机扫码发生未知错误，稍后重试",
        icon: "none",
      });
      const t = setTimeout(() => {
        this.whitoutReward();
        clearTimeout(t);
      }, 2000);
    },
    // 扫码
    async handleTakeScanCode(e) {
      const _this = this;
      if (this.canScan) {
        // 扫码间隔控制
        this.canScan = false;
        const { detail } = e;
        if (detail) {
          // 获取到扫码信息
          const { result } = detail;
          let barCode = result;
          // 如果是带链接的码儿 解析一下参数
          if (result.includes("https://crm3-cps-terminal.biz-united.com.cn")) {
            const params = getUrlPrames({ url: result });
            const { code } = params;
            barCode = code;
          }
          // 重复扫码的判断逻辑
          if (this.scanSuccessCode.includes(barCode)) {
            const firstCode = this.scanSuccessCode[0] || "";
            // 如果第一个成功扫码的码 和现在扫的一样，则视为正在一个劲的扫当前的商品码，则不执行后续扫码逻辑
            if (firstCode == barCode) {
              this.canScan = true;
              return;
            } else {
              // 如果第一个成功扫码的码 和现在扫的不一样
              // 则视为又重复扫到了一个 成功过的码，则 提示正在重复扫码。
              if (this.repeatScanTips) {
                this.canScan = true;
                // 如果又一直在扫同一个码，就不再提示了
                return;
              }
              // 震动提醒
              Taro.vibrateLong({});
              this.canScan = true;
              Taro.showToast({
                title: "重复扫码了~",
                icon: "none",
              });
              // 提示一次就不再提示了
              this.repeatScanTips = true;
              return;
            }
          }
          // 震动提醒
          Taro.vibrateLong({});
          const verify = await scanSecondVerify();
          this.barCode = barCode;
          // 验证 是否需要输入二维码验证码信息verify = true 的时候才需要
          if (verify) {
            this.verifyCode = true;
          } else {
            if (barCode) {
              multipleScan(
                {
                  barCode: barCode,
                  location: _this.selfLocation,
                },
                _this.scanCallBack,
                _this.scanError
              );
            }
          }
        }
      }
    },
    // 扫码的回调
    scanCallBack(data) {
      // 重复扫码提示 重置
      this.repeatScanTips = false;
      const e = {
        ...data,
        number: 0, // 插入扫码商品数量
      };
      this.scanInfos.unshift(e);
      // 同一种物料和同一个码类型的 合并 数量
      const { productCode, codeTypeId } = data;
      const exProductCode = this.scanInfosSum.find(
        (c) => c.productCode === productCode && c.codeTypeId === codeTypeId
      );
      if (!exProductCode) {
        this.scanInfosSum.unshift({
          ...e,
        });
      }
      this.scanSuccessCode.unshift(this.barCode);
      request
        .get(scan.SCAN_CASE, {
          recordCodes: data.recordCode,
        })
        .then((response) => {
          if (response) {
            const value = Object.values(response);
            const c = this.scanInfos.find(
              (e) => e.recordCode == data.recordCode
            );
            c.number = value[0] || 0;

            //同一种物料和同一个码类型 的 合并 数量
            const sumC = this.scanInfosSum.find(
              (e) =>
                e.productCode == data.productCode &&
                e.codeTypeId === data.codeTypeId
            );
            sumC.number = sumC.number + c.number;
          }
        });
      this.canScan = true;
      // 关闭手动录入弹窗
      this.inputDialog = false;
    },
    // 扫码失败的回调
    scanError(e) {
      this.canScan = true;
      if (e) {
        // 接口有返回的时候
        const { remark } = e;
        if (remark === '重复扫码') {
          this.scanSuccessCode.unshift(this.barCode);
        }
      }
    },
    // 结束扫码 弹窗
    async handleShowReward() {
      this.canScan = false;
      if (this.scanInfos && this.scanInfos.length) {
        Taro.showLoading({
          title: "获取奖励信息",
          mask: true,
        });
        this.showRewardDialog = true;
        const code = this.scanInfos.map((e) => e.recordCode);
        try {
          const box = await request.get(scan.SCAN_CASE, {
            recordCodes: code.join(","),
          });
          const rebate = await request.get(scan.SCAN_REBATE, {
            recordCodes: code.join(","),
          });
          Taro.hideLoading({
            noConflict: true,
          });
          if (rebate) {
            this.scanRebate.forEach((item2) => {
              const reward = rebate.find(
                (r) => r.rewardType === item2.rewardType
              );
              if (reward) {
                if (rebate.rewardType === "integral") {
                  item2.value = reward.number || 0;
                } else {
                  item2.value = setPrecision(reward.number || 0);
                }
              }
            });
          }
          if (box) {
            let temp = this.unitRegular(box);
            let tempCase = "";
            temp.forEach((item) => {
              tempCase += item;
            });
            this.caseData = tempCase;
          }
        } catch (e) {
          Taro.hideLoading({
            noConflict: true,
          });
        }
      } else {
        Taro.navigateBack();
      }
    },
    // 关闭
    handleClose() {
      this.showRewardDialog = false;
      Taro.navigateBack();
    },
    // 手动输入码信息
    handleShowInputDialog() {
      this.inputDialog = true;
      this.inputContent = "";
    },
    //
    handleInputChange(event) {
      this.inputContent = event.target ? event.target.value : event;
      this.barCode = this.inputContent;
    },
    // 提交
    handleCodeSubmit() {
      if (this.barCode && this.barCode.length) {
        multipleScan(
          {
            barCode: this.barCode,
            location: this.selfLocation,
          },
          this.scanCallBack,
          this.scanError
        );
      } else {
        Taro.showToast({
          title: "码信息不能为空",
          icon: "none",
        });
      }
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
  },
};
</script>
