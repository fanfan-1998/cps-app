<template>
  <bm-layout
    :title="entryPage.title"
    :header="true"
  >
    <div class="scan-code-page">
      <view class="custom-scan-content">
        <div class="scan-code-inputType">
          <div
            v-show="!isTf"
            class="manual-input-type"
            @click="modalShow = true"
          >
            <span>卖品手动输入</span>
          </div>
          <div
            v-if="!['redemption-coupon', 'write-off'].includes(entryPage.type) && !isTf"
            class="gift-input-type"
            @click="gifTinput"
          >
            <span>赠品扫码</span>
          </div>
        </div>
        <view
          v-show="!isTf"
          class="camera-box"
        >
          <camera
            v-if="!modalShow && !modalVisible && !productQuantity"
            mode="scanCode"
            flash="auto"
            frame-size="large"
            class="scan-view"
            @scanCode="scanCode"
          >
            <view
              v-if="!modalShow && !modalVisible && !productQuantity"
              class="scan-wrap"
            >
              <view class="scan-line"/>
              <view
                class="camera-box_button"
                @click="selectPicture"
              >
                从相册选择
              </view>
            </view>
          </camera>
        </view>
      </view>

      <view class="list-box">
        <at-tabs
          :tab-list="tabList"
          :current="current"
          :on-click="handleClick"
        >
          <at-tabs-pane
            :index="0"
            :current="current"
          >
            <view class="scroll-container">
              <scroll-view
                v-if="current === 0"
                scroll-y="true"
                scroll-with-animation
                :lower-threshold="50"
                :style="`height: 100%`"
              >
                <view
                  v-for="(item, key, index) in listData"
                  :key="index"
                  class="list-item"
                >
                  <div class="list-row head">
                    <img
                      class="goodsimg"
                      :src="baseImageUrl + item.productPicture + '.id'"
                      alt=""
                    >
                    <div class="row_info">
                      <div>
                        <p>
                          <span class="value code">{{ item.productCode }}</span>
                        </p>
                        <p>
                          <span class="value">{{ item.productName }}</span>
                        </p>
                      </div>
                      <div class="product_specifications">
                        <span>规格：</span><span>{{ item.productSpec || "" }}</span>
                      </div>
                      <div
                        class="row_info_quantity"
                        @click="rowInfoQuantity(listData[key], index, current, true)"
                      >
                        <span>扫码数量 x</span><span
                        class="value"
                        style="color: #860000; font-weight: 600;margin-left: 6rpx;"
                      >
                          <!-- {{ listData[key].code.length }} -->
                          {{ listData[key].quantity || 0 }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="list-row body price">
                    <div class="price-text">
                      <span class="label">批次号</span>
                      <input
                        class="at-input-text"
                        :disabled="true"
                        :value="listData[key].productBatch || ''"
                        placeholder="请输入批次号"
                      >
                    </div>
                    <div
                      v-if="item.isMatch"
                      class="price-text"
                    >
                      <span class="label">库存数量</span>{{ item.currentNumber }}
                    </div>
                    <div
                      v-if="!['redemption-coupon', 'write-off'].includes(entryPage.type)"
                      class="price-text"
                    >
                      <span class="label">商品总价</span>
                      <text>{{ item.totalPrice || 0 }}</text>
                    </div>
                    <div
                      v-if="!['redemption-coupon', 'write-off'].includes(entryPage.type)"
                      class="price-text"
                    >
                      <span class="label">建议零售价</span>
                      <text>{{ item.retailPrice || 0 }}</text>
                    </div>

                    <div
                      v-if="!['redemption-coupon', 'write-off'].includes(entryPage.type)"
                      class="price-text-actualPrice"
                    >
                      <div class="at-value">
                        <span class="label">实际零售价</span>
                        <input
                          class="at-input-text"
                          :value="item.actualPrice"
                          placeholder="请输入实际零售价"
                          @input="(event) => actualPriceInput({ index, event, key })"
                          @blur="(e) => handleNumInput(e, index, key, item.productCode)"
                        >
                      </div>
                      <img
                        src="../../assets/images/edit.png"
                        alt="编辑图标"
                      >
                    </div>

                    <div
                      v-if="!['redemption-coupon', 'write-off'].includes(entryPage.type)"
                      class="price-text-actualPrice"
                      @click="openInput(key, index)"
                    >
                      <div class="at-value">
                        <span class="label">计算折扣</span>
                        <span v-if="!showInputComponent">{{ item.discountRatio }}</span>

                        <input
                          v-if="showInputComponent"
                          ref="discountRatioInput"
                          class="at-input-text"
                          :cursor="9999"
                          type="number"
                          :value="item.discountRatioNumber"
                          placeholder="请输入计算折扣"
                          @blur="(e) => calculatePriceByDiscount(e, key)"
                        >
                      </div>
                      <img
                        v-if="!showInputComponent"
                        src="../../assets/images/edit.png"
                        style="width: 28rpx; height: 28rpx;"
                        alt="编辑图标"
                      >
                    </div>
                  </div>
                  <div class="list-row body">
                    <div>码信息</div>
                    <div>
                      <p
                        v-for="i in listData[key].code"
                        class="value"
                      >
                        <span>{{ i.barcode }}</span>
                        <span
                          class="icon iconfont bm-a-shanchu1x"
                          @click="deleteCode(i.barcode, item.productCode, listData[key].productBatch)"
                        />
                      </p>
                    </div>
                  </div>
                </view>
              </scroll-view>
            </view>
          </at-tabs-pane>
          <at-tabs-pane
            :index="1"
            :current="current"
          >
            <view class="scroll-container">
              <scroll-view
                v-if="current === 1"
                scroll-y="true"
                scroll-with-animation
                :lower-threshold="50"
                :style="`height: 100%`"
              >
                <view
                  v-for="(item, key, index) in giftData"
                  :key="index"
                  class="list-item"
                >
                  <div class="list-row head">
                    <img
                      class="goodsimg"
                      :src="baseImageUrl + item.productPicture + '.id'"
                      alt=""
                    >
                    <div class="row_info">
                      <div>
                        <p>
                          <span class="value code">{{ item.productCode }}</span>
                        </p>
                        <p>
                          <span class="value">{{ item.productName }}</span>
                        </p>
                      </div>
                      <div class="product_specifications">
                        <span>规格：</span><span>{{ item.productSpec || "" }}</span>
                      </div>
                      <div
                        class="row_info_quantity"
                        @click="rowInfoQuantity(giftData[key], index, current, true)"
                      >
                        <span>扫码数量 x</span><span
                        class="value"
                        style="color: #860000; font-weight: 600; margin-left: 6rpx;"
                      >
                          {{ giftData[key].quantity || 0 }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="list-row body price">
                    <div class="price-text">
                      <span>批次号：</span>
                      <input
                        class="at-input-text"
                        :disabled="true"
                        :value="giftData[key].productBatch || ''"
                        placeholder="请输入批次号"
                      >
                    </div>
                    <div class="price-text">
                      <span>库存数量：</span>{{ item.currentNumber }}
                    </div>
                  </div>
                  <div class="list-row body">
                    <div>码信息</div>
                    <div>
                      <p
                        v-for="i in giftData[key].code"
                        class="value"
                      >
                        <span>{{ i.barcode }}</span>
                        <span
                          class="icon iconfont bm-a-shanchu1x"
                          @click="giftdeleteCode(i.barcode, item.productCode, giftData[key].productBatch)"
                        />
                      </p>
                    </div>
                  </div>
                </view>
              </scroll-view>
            </view>
          </at-tabs-pane>
        </at-tabs>
        <view class="list-bottom-button">
          <button @tap="beforeSubmit">
            确认{{ entryPage.title }}
          </button>
        </view>
      </view>
    </div>
    <div
      v-if="modalShow"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div class="custom-modal-body_title">
          产品串码
        </div>
        <div>
          <input
            v-model="productCode"
            type="text"
            placeholder="请输入产品串码"
          >
          <div class="button-box">
            <div
              class="button-sxg default"
              @click="modalShow = false"
            >
              取消
            </div>
            <div
              class="button-sxg default"
              @click="
                beforeGetInfo(productCode, '2');
                modalShow = false;
              "
            >
              确认
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- v-if="modalVisible" -->
    <div
      v-if="modalVisible"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div
          v-if="memberNameDevelop"
          class="cus-row"
        >
          <div class="label">
            会员姓名
          </div>
          <div class="val">
            <at-input
              :value="memberName"
              :disabled="disabled"
              :on-change="(v) => handleInput('memberName', v)"
            />
          </div>
        </div>
        <div class="cus-row verification">
          <div class="label">
            会员手机号
          </div>
          <div class="verificationCode">
            <div class="val verificationinput">
              <at-input
                :value="memberPhone"
                :on-change="(v) => handleInput('memberPhone', v)"
              />
            </div>
            <!-- <button class="verificationbutton" :disabled="isButtonDisabled" @click="getVerificationCode" v-if="giftScanData.length">{{
              isCountingDown? `${countdown}秒后重试` : '获取验证码' }}</button> -->
            <div
              class="verificationbutton"
              @click="PhoneMembers"
            >
              查询会员
            </div>
            <!-- <div class="verificationbutton" @click="PhoneMembers" v-else>查询会员</div> -->
          </div>
          <div v-if="!giftScanData.length">
            <text
              v-if="isitAmember"
              class="member"
            >
              已有会员
            </text>
            <text
              v-else
              class="nonMember"
            >
              新增会员
            </text>
          </div>
          <!-- <div class="val" v-else>
            <at-input
              :value="memberPhone"
              :onChange="(v) => handleInput('memberPhone', v)"
            />
          </div> -->
        </div>
        <div
          v-if="giftScanData.length"
          class="cus-row verification"
        >
          <div class="label">
            验证码
          </div>
          <div class="verificationCode">
            <div class="val verificationinput">
              <at-input
                :value="verificationinput"
                :on-change="(v) => handleInput('verificationinput', v)"
              />
            </div>
            <button
              v-if="giftScanData.length"
              class="verificationbutton"
              :disabled="isButtonDisabled"
              @click="getVerificationCode"
            >
              {{
                isCountingDown ? `${countdown}秒后重试` : '获取验证码'
              }}
            </button>
          </div>
          <div>
            <text
              v-if="isitAmember"
              class="member"
            >
              已有会员
            </text>
            <text
              v-else
              class="nonMember"
            >
              新增会员
            </text>
          </div>
        </div>
        <div class="cus-row">
          <div class="label">
            金额
          </div>
          <div class="val">
            <at-input
              type="number"
              :disabled="true"
              :value="dealMoney"
              :on-change="(v) => handleInput('dealMoney', v)"
            />
          </div>
        </div>
        <div class="button-box">
          <div
            class="button-sxg default"
            @click="modalVisible = false"
          >
            取消
          </div>
          <div
            class="button-sxg default"
            @click="scanCodeOutbound"
          >
            确认
          </div>
        </div>
      </div>
    </div>
    <!-- v-if="productQuantity" -->
    <div
      v-if="productQuantity"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div class="body-information">
          <div class="customname">
            <div class="custom-modal-body_title">
              批次号:
            </div>
            <picker
              class="pickerType"
              mode="selector"
              name="country"
              :disabled="quantityDisabled"
              :value="batchNumberIndex"
              :range="batchnumberList"
              range-key="batchNo"
              placeholder="请选择"
              @change="projectChange($event)"
            >
              <div class="picker">
                {{
                  batchnumberList[batchNumberIndex] ? batchnumberList[batchNumberIndex].batchNo : "请选择批次号"
                }}
              </div>
            </picker>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">
              库存数量:
            </div>
            <input
              v-model="currentNumber"
              type="text"
              placeholder="请输入库存数量"
              :disabled="true"
            >
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">
              产品数量:
            </div>
            <input
              v-model="quantity"
              type="text"
              placeholder="请输入产品数量"
              :disabled="false"
            >
          </div>
          <!-- <picker class="pickerType" mode="selector"  name="country" :value="index"  @change="projectChange($event)" :range="batchnumberList" range-key="dictValue" placeholder="请选择">
            <div class="picker"  v-if="leaveList.length">
              {{ leaveList[index] ? leaveList[index].dictValue : "请选择操作单据类型"}}
            </div>
          </picker>  -->
        </div>
        <div class="button-box">
          <div
            class="button-sxg default"
            @click="productQuantity = false"
          >
            取消
          </div>
          <div
            class="button-sxg default"
            @click="barCodeQuantity({quantity,batchNo,currentNumber},current)"
          >
            确认
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import {getImageBaseUrl, getScanLocation} from "@/utils/common";
import request from "../../utils/request";
import bluetoothService from "@/utils/bluetoothService";
import "./index.scss";
import {inputNumberValidation, isEmpty} from "@/utils/common";
import Decimal from "decimal.js"

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("./assets/playableDemo/preview.mp3");

export default {
  name: "ScanCodeOutbound",
  data() {
    return {
      isTf: false, // 是否可以扫码
      current: 0,
      tabList: [
        {title: "卖品详情"}
      ],
      productCode: "", // 产品串码
      scanCodeEncoding: "",
      quantity: "", // 条形码 产品数量
      productQuantity: false, // 产品数量弹窗
      modalShow: false, // 打开输入弹窗
      baseImageUrl: getImageBaseUrl(),
      historyScanData: [], // 扫码数据集合
      giftScanData: [],//赠品扫码数据集合
      listData: {}, // 列表渲染数据(通过historyScanData解析的数据  { '酒A': {code: [] } }
      giftData: {},//赠品数据
      entryPage: {
        title: "商品销售",
        promptMessage: "确认出库?",
        type: "scanCodeOutboundStore",
        data: {},
      }, // 入口页面
      /**
       * 入口页面匹配列表(多个功能使用到了扫码)
       * title: 页面标题
       * promptMessage:提交提示
       * type:入口类型用于判断那个页面进入
       * data: 外部传入的数据
       */
      entryMatching: [
        {
          title: "商品销售",
          promptMessage: "商品销售?",
          type: "scanCodeOutboundStore",
          data: {},
        }, {
          title: "核销出库",
          promptMessage: "确认出库?",
          type: "write-off",
          data: {},
        }, {
          title: "卡券核销出库",
          promptMessage: "确认卡券核销出库?",
          type: "redemption-coupon",
          data: {},
        },
      ],
      modalVisible: false, // 提交弹窗
      dealMoney: "", // 金额
      memberPhone: "", // 会员手机号
      verificationinput: "",//验证码
      memberName: "", // 会员名称
      actualPrice: "", // 实际零售价
      quantityModal: false,//产品数量弹窗，做双重验证
      isButtonDisabled: false, // 验证码按钮
      isCountingDown: false,
      countdown: 60,//倒计时
      disabled: false,//是否可输入-会员名称
      // giftFlag:false,//是否会员
      isitAmember: false,
      memberNameDevelop: false,//会员名称显隐
      batchnumberList: [],// 批次号数据
      batchNumberIndex: '',//批次号下标
      currentNumber: '', // 库存数量
      batchNo: null, //批次号
      arrindex: 0, // 每条数据的下标
      prdoduct: {},//本品扫码数据
      prdoductGift: {},//赠品
      quantityDisabled: false,//修改数量禁用批次号

      showInputComponent: false, // 输入框显示
      frontId: "",
      allow: true, // 允许提交 防止重复提交
    };
  },
  watch: {
    giftData: {
      handler(value) {
        console.log(value, 'giftData');
        if (value && JSON.stringify(value) !== '{}') {
          this.tabList = [
            {title: "卖品详情"},
            {title: "赠品详情"},
          ]
        }
      },
      deep: true,
      immediate: true,
    }
  },

  async onLoad(options) {
    console.log(options, 'options');
    this.frontId = new Date().getTime();
    Taro.removeStorageSync("pageData");
    if (options.type) {
      this.entryPage = this.entryMatching.filter(
        (i) => i.type === options.type
      )[0];
    }
    if (this.entryPage.type === "scanCodeOutboundStore") {
      // 商品销售
      const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
      this.entryPage.data.terminal = ter;
    }

    if (["write-off", "redemption-coupon"].includes(this.entryPage.type)) {
      if(options.verifyCode) {
        options.verifyCode = decodeURIComponent(options.verifyCode)
      }
      // 核销 (积分、卡券)
      this.entryPage.data = {
        ...options,
        terminal: Taro.getStorageSync("terminalVoItem"),
      }
      this.tabList = this.tabList.splice(0, 1)
    }
  },

  async onShow() {
    await getScanLocation();

    // 仅监听“数据接收事件”，不做任何连接操作
    this.listenBluetoothData();

    let pageData = Taro.getStorageSync("pageData");
    console.log("pageData", pageData);
    if (pageData) {
      let {listCode, giftScanCode} = pageData
      let giftData = this.giftData
      let matchedItems = [...this.giftScanData]
      for (const key in listCode) {
        if (giftData.hasOwnProperty(key) && giftData[key].barcode + giftData[key].productBatch == listCode[key].barcode + giftData[key].productBatch) {
          giftData[key] = giftData[key]
        } else {
          giftData[key] = listCode[key]
        }
      }

      giftScanCode.forEach(item1 => {
        if (!matchedItems.length) {
          matchedItems.push(item1)
        } else {
          const matchendItme = matchedItems.find((item2) => {
            return (item2.barcode + item2.productBatch) === (item1.barcode + item1.productBatch)
          })
          if (!matchendItme) {
            matchedItems.push(item1)
          }
        }
      });
      this.current = 1
      this.giftScanData = matchedItems
      this.giftData = giftData
      this.handleClick(this.current);
    }
  },
  
  // 页面隐藏时调用（包括跳转离开）
  onHide() {
    // 页面隐藏时，移除蓝牙数据接收的监听
    if (this.handleReceivedData) {
      bluetoothService.off("dataReceived", this.handleReceivedData);
      // 可选：清空引用，帮助垃圾回收
      this.handleReceivedData = null;
    }
  },

  /**
   * 卸载
   */
  onUnload() {
    Taro.removeStorageSync("historyScanData");
    Taro.removeStorageSync("listData");
    Taro.removeStorageSync("pageData");

    // 页面销毁时，移除蓝牙数据接收的监听（彻底清理）
    if (this.handleReceivedData) {
      bluetoothService.off("dataReceived", this.handleReceivedData);
      // 可选：清空引用，帮助垃圾回收
      this.handleReceivedData = null;
    }
  },

  beforeDestroy() {
    Taro.removeStorageSync("pageData");
  },

  methods: {
    /**
     * 从相册选择
     */
    selectPicture() {
      wx.scanCode({
        scanType: ['barCode', 'qrCode', 'wxCode', 'datamatrix', 'pdf417'],
        success: (res) => {
          console.log(res);
          if (res.errMsg === "scanCode:ok") {
            res.result.indexOf("HTTP") !== -1 ? this.beforeGetInfo(this.analysisCode(res.result)) : this.beforeGetInfo(res.result);
          }
        },
        complete: (res) => {
        }
      })
    },
    /**
     * 扫码
     * @param {*} event
     */
    scanCode(event) {
      if (this.isTf) return;

      this.current = 0
      wx.vibrateShort(); // 触发手机振动
      innerAudioContext.play(); // 提示音
      const result = event.detail.result; // 获取校验扫描结果
      const code = result.indexOf("HTTP") !== -1 ? this.analysisCode(result) : result
      this.beforeGetInfo(code);
    },

    // 监听蓝牙数据，接收后更新页面
    listenBluetoothData() {
      if (this.handleReceivedData) {
        bluetoothService.off("dataReceived", this.handleReceivedData);
      }
      // 保存回调引用，方便后续移除
      this.handleReceivedData = (data) => {
        if (this.isTf) return;
        this.current = 0;
        wx.vibrateShort(); // 触发手机振动
        const result = data; // 获取校验扫描结果
        const code =
          result.indexOf("HTTP") !== -1 ? this.analysisCode(result) : result;
        this.beforeGetInfo(code);
      };
      // 订阅单例的“数据接收事件”
      bluetoothService.on("dataReceived", this.handleReceivedData);
    },

    // tab切换
    handleClick(value) {
      this.current = value;
      this.resetPagination(this.giftData)
    },

    resetPagination(giftData) {
      this.giftData = {}
      this.giftData = giftData
    },

    // 选择批次号
    projectChange(e) {
      console.log('picker发送选择改变，携带下标为', e)
      this.batchNumberIndex = e.detail.value
      this.currentNumber = this.batchnumberList[e.detail.value].currentNumber
      this.batchNo = this.batchnumberList[e.detail.value].batchNo
      if (this.current === 0) {
        this.prdoduct.productBatch = this.batchnumberList[e.detail.value].batchNo;
        this.prdoduct.currentNumber = this.batchnumberList[e.detail.value].currentNumber;
      } else {
        this.prdoductGift.productBatch = this.batchnumberList[e.detail.value].batchNo;
        this.prdoductGift.currentNumber = this.batchnumberList[e.detail.value].currentNumber;
      }
    },

    /**
     * 获取批次号类型数据字典
     */
    getLeaveList(terminalCode, productCode) {
      request
        .get("/crm-octm/v1/scanner/productStock/findByConditionsGroupByProductAndBatch", {
          terminalCode,
          productCode,
          pageSize: 20,
        })
        .then((res) => {
          this.batchnumberList = res.records
        });
    },


    // 赠品录入
    gifTinput() {
      let code = {
        historyScanData: this.historyScanData, // 卖品数据
        giftScanData: this.giftScanData,//赠品
        giftData: this.giftData // 赠品
      }
      Taro.navigateTo({
        url: '/views/scan-code-outbound/components/gift-input/index?type=scanGiftInput',
        success: (res) => {
          res.eventChannel.emit("historyScanDataValue", code)
        }
      });
    },

    /**
     * 修改扫码数量
     */
    rowInfoQuantity(code, index, current, quantityDisabled) {

      const {orderInfo, terminal} = this.entryPage.data;
      if (code.isMatch) {
        if (current == 0) {
          this.scanCodeEncoding = code.barcode
          this.arrindex = index
          this.quantityDisabled = quantityDisabled
          this.productQuantity = true
        } else {
          this.scanCodeEncoding = code.barcode
          this.prdoductGift = code
          this.arrindex = index
          this.batchNumberIndex = code.barcodeDtos.batchNumberIndex
          this.currentNumber = code.barcodeDtos.currentNumber
          this.batchNo = code.barcodeDtos.productBatch

          this.quantityDisabled = quantityDisabled
          this.productQuantity = true
          this.getLeaveList(terminal.terminalCode, code.productCode)
        }
      }
    },

    // 手机号格式校验方法
    validatePhone() {
      return /^1[3-9]\d{9}$/.test(this.memberPhone);
    },

    // 手机号验证
    async getVerificationCode() {
      if (!this.validatePhone()) {
        // this.$message.error('请输入正确的手机号');
        Taro.showToast({
          title: "请输入正确的手机号",
          icon: "none",
        });
        return;
      }
      this.isButtonDisabled = true;
      this.isCountingDown = true;
      try {
        await request.post(`/crm-octm/v1/mallMember/sendSmsCode?phone=${this.memberPhone}`);
        Taro.showToast({
          title: "验证码已发送，请查收",
          icon: "none",
        });

      } catch (error) {
        Taro.showToast({
          title: "获取验证码失败，请稍后重试",
          icon: "none",
        });
      } finally {
        // 启动倒计时
        this.startCountdown();
      }
    },

    // 手机号查询会员
    async PhoneMembers() {
      if (!this.validatePhone()) {
        // this.$message.error('请输入正确的手机号');
        Taro.showToast({
          title: "请输入正确的手机号",
          icon: "none",
        });
        return;
      }
      try {
        const response = await request.get(`/crm-octm/v1/mallMember/findDetailByPhone?phone=${this.memberPhone}`);
        if (response) {
          this.memberName = response.memberName
          this.disabled = true
          this.isitAmember = true

          // 显示会员输入框
          this.memberNameDevelop = true
          // this.giftFlag = false
        } else {
          this.disabled = false
          this.isitAmember = false
          // 显示会员输入框
          this.memberNameDevelop = true

          Taro.showToast({
            title: "暂未查询到会员信息，请进行会员新增",
            icon: "none",
            duration: 3000,
          });
        }

      } catch (err) {
        console.log(err);
      }

    },

    startCountdown() {
      let timer = setInterval(() => {
        this.countdown--;
        if (this.countdown < 0) {
          clearInterval(timer);
          this.isCountingDown = false;
          this.countdown = 60;
          this.isButtonDisabled = false;
        }
      }, 1000);
    },

    /**
     * 删除码
     * @param barcode
     * @param name
     * @param productBatch
     */
    deleteCode(barcode, name, productBatch) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: (res) => {

          if (res.confirm) {
            this.historyScanData = this.historyScanData.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.listData[name + productBatch].code = this.listData[name + productBatch].code.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.listData[name + productBatch].quantity = this.listData[name + productBatch].code.length
            if (this.listData[name + productBatch].code.length === 0) {
              this.$delete(this.listData, name + productBatch);
            }
          }
        },
      });
    },

    /**
     * 赠品-删除码
     * @param barcode
     * @param name
     */
    giftdeleteCode(barcode, name, productBatch) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            this.giftScanData = this.giftScanData.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.giftData[name + productBatch].code = this.giftData[name + productBatch].code.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.giftData[name + productBatch].quantity = this.giftData[name + productBatch].code.length
            if (this.giftData[name + productBatch].code.length === 0) {
              this.$delete(this.giftData, name + productBatch);
            }
            this.giftRenderDataSet(this.giftScanData)
          }
        },
      });
    },

    /**
     *  扫码-输入数量
     */
    barCodeQuantity(arr, current) {
      let {quantity, batchNo,} = arr
      const pageType = this.entryPage.type;
      const prdoduct = this.prdoduct
      const prdoductGift = this.prdoductGift
      if (!quantity) {
        Taro.showToast({
          title: "请输入商品数量",
          icon: "none",
          duration: 2000,
        })
        return
      }
      if (!batchNo) {
        Taro.showToast({
          title: "请选择批次号",
          icon: "none",
          duration: 2000,
        })
        return
      }

      // 本品
      let quantityCode = inputNumberValidation(quantity) || 1;
      if (quantityCode === '' || quantityCode === 0) {
        // 数量默认1
        quantityCode = '1'
      }

      console.log(quantityCode, current, pageType);
      if (current.toString() === '0') {
        // 本品
        if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {

          if (this.listData[prdoduct.productCode + prdoduct.productBatch]) {
            this.listData[prdoduct.productCode + prdoduct.productBatch].quantity = quantityCode
          } else {

            prdoduct.quantity = parseInt(quantityCode)
            this.historyScanData.unshift(prdoduct);

          }
          this.buildRenderDataSet(this.historyScanData)

        } else {
          const KEY1 = prdoduct.productCode + prdoduct.productBatch
          if (this.listData[KEY1]) {
            console.log('新增');
            this.historyScanData.forEach((i) => {
              const KEY = i.productCode + i.productBatch
              if (KEY === KEY1) {
                i.quantity = parseInt(quantityCode)
                i.barcodeDtos.quantity = parseInt(quantityCode)
                i.barcodeDtos.productBatch = prdoduct.productBatch
                i.barcodeDtos.currentNumber = prdoduct.currentNumber
                i.barcodeDtos.productCode = prdoduct.productCode
                i.barcodeDtos.barcode = prdoduct.barcode
              }
            })

          } else {
            console.log('编辑');
            prdoduct.quantity = parseInt(quantityCode)
            prdoduct.barcodeDtos.quantity = parseInt(quantityCode)
            prdoduct.barcodeDtos.productBatch = prdoduct.productBatch
            prdoduct.barcodeDtos.currentNumber = prdoduct.currentNumber
            prdoduct.barcodeDtos.productCode = prdoduct.productCode
            prdoduct.barcodeDtos.barcode = prdoduct.barcode

            // this.historyScanData.push(prdoduct)
            this.historyScanData.unshift(prdoduct);


          }
          this.buildRenderDataSet(this.historyScanData)

        }
      }
      // 赠品
      else {
        if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {

          if (this.giftData[prdoductGift.productCode + prdoductGift.productBatch]) {
            this.giftData[prdoductGift.productCode + prdoductGift.productBatch].quantity = parseInt(quantityCode)
          } else {

            prdoductGift.quantity = parseInt(quantityCode)
            this.giftScanData.unshift(prdoductGift)
          }
          this.giftRenderDataSet(this.giftScanData)

        } else {
          const KEY1 = prdoductGift.productCode + prdoductGift.productBatch
          if (this.giftData[KEY1]) {
            this.giftScanData.forEach((i) => {
              const KEY = i.productCode + i.productBatch
              if (KEY === KEY1) {
                i.quantity = parseInt(quantityCode)
                i.barcodeDtos.quantity = parseInt(quantityCode)
                i.barcodeDtos.productBatch = prdoductGift.productBatch
                i.barcodeDtos.currentNumber = prdoductGift.currentNumber
                i.barcodeDtos.productCode = prdoductGift.productCode
                i.barcodeDtos.barcode = prdoductGift.barcode
                i.giftFlag = 0
              }
            })

          } else {
            prdoductGift.quantity = parseInt(quantityCode)
            prdoductGift.barcodeDtos.quantity = parseInt(quantityCode)
            prdoductGift.barcodeDtos.productBatch = prdoductGift.productBatch
            prdoductGift.barcodeDtos.currentNumber = prdoductGift.currentNumber
            prdoductGift.barcodeDtos.productCode = prdoductGift.productCode
            prdoductGift.barcodeDtos.barcode = prdoductGift.barcode
            this.giftScanData.unshift(prdoductGift);

          }
          this.giftRenderDataSet(this.giftScanData)
        }
      }
      this.productQuantity = false
    },

    /**
     * 获取信息前 - 扫码
     */
    beforeGetInfo(code) {
      this.isTf = true;
      const historyScanData = this.historyScanData;
      this.scanCodeEncoding = code
      this.current = 0

      this.batchNumberIndex = '';//批次号下标
      this.currentNumber = ''; // 库存数量
      this.batchNo = null; //批次号
      this.quantityDisabled = false;//修改数量禁用批次号
      const isHistory = historyScanData.filter((i) => !i.isMatch && i.barcode === code);
      console.log(code, historyScanData)
      const giftBarcode = this.giftScanData.filter((i) => !i.barcode.includes("69") && i.barcode === code);

      if (giftBarcode.length > 0) {
        wx.showToast({
          title: `码重复`,
          icon: "none",
        });
        this.repetitionScanCodeTime(1000);
        return false;
      }

      if (isHistory.length > 0) {
        wx.showToast({
          title: `此码已扫描`,
          icon: "none",
        });
        this.repetitionScanCodeTime(1000);
        return false;
      }
      this.repetitionScanCodeTime(1000);
      const pageType = this.entryPage.type;
      if (['redemption-coupon', 'write-off', 'scanCodeOutboundStore'].includes(pageType)) {
        // 商品销售
        this.getScanCodeOutboundStore(code);
      }
    },

    /**
     * 商品销售 - 通过code获取二维码信息
     * @param {*} code
     */
    async getScanCodeOutboundStore(code) {

      Taro.showLoading({title: "查询中..."});
      const {orderInfo, terminal} = this.entryPage.data;
      console.log("出库", terminal, "11");
      try {
        const res = await request.post(
          "/crm-octm/v1/scanner/scanCodeRecord/validateScanNew",
          {
            barcode: code,
            participatorType: "terminal",
            participatorName: terminal.terminalName,
            participatorCode: terminal.terminalCode,
            relateCode: "",
            relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
            scanAction: "terminal_outbound",
            orderCode: "",
            frontId: this.frontId,
            ...this.$store.state.app.location,
          }
        );

        res.forEach(item => {
          item.barcodeDtos = this.createBarcodeDtos(item)
          const actualPrice = Number((item.retailPrice || 0).toFixed(2));
          Object.assign(item, {
            actualPrice,
            discountRatio: this.numberToChinese(100)
          });
        })

        Taro.hideLoading();
        const isMatch = res.some(item => item.isMatch) // 条码
        if (isMatch) {
          this.quantityModal = true //输入数量弹窗,做双重验证
          await this.getLeaveList(terminal.terminalCode, res[0].productCode)
          this.handle69Code(res[0], res[0].barcodeDtos)
        } else {
          const isSplitFlag = res.some(item => item.splitFlag === '1')
          if (isSplitFlag) {
            await this.splitTheQRCode(code) // 拆包， 将一(盒，箱)等拆零销售
          }
          res.forEach(item => {
            this.handleQRCode(item, item.barcodeDtos)
          })
          this.buildRenderDataSet(this.historyScanData);
        }

      } catch (e) {
        setTimeout(() => { // 防止报错的时候提示马上消失
          Taro.hideLoading();
        }, 1000)
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    // 处理69码
    handle69Code(res, barcodeDtos) {
      res.barcodeDtos = barcodeDtos;
      this.productQuantity = true;
      this.prdoduct = res;
    },

    // 处理二维码
    handleQRCode(res, barcodeDtos) {
      this.handleSingleQRCode(res, barcodeDtos);
    },

    // 处理单个二维码
    handleSingleQRCode(res, barcodeDtos) {
      console.log("处理单个二维码");
      res.barcodeDtos = barcodeDtos;
      this.historyScanData.unshift(res);
    },

    // 处理箱码
    handleCaseCode(res, barcodeDtos) {
      const {childBarcodeList, ...baseItem} = res;

      childBarcodeList.forEach(barcode => {
        const codeInfo = {...baseItem};
        codeInfo.barcode = barcode;
        codeInfo.barcodeDtos = {...barcodeDtos, barcode};

        const isExist = this.historyScanData.some(i => i.barcode === barcode
          && i.productCode === codeInfo.productCode && i.productBatch === codeInfo.productBatch);

        !isExist && this.historyScanData.unshift(codeInfo);
      });

      this.buildRenderDataSet(this.historyScanData);
    },

    // 创建barcodeDtos的
    createBarcodeDtos(res) {
      return {
        actualPrice: this.formatPrice(res.retailPrice),
        discountRatio: this.numberToChinese(100),
        barcode: res.barcode,
        productBatch: res.productBatch,
        productCode: res.productCode
      }
    },

    formatPrice(price) {
      return Number((price || 0).toFixed(2));
    },

    /**
     * 整单拆零
     * @param barcode
     */
    async splitTheQRCode(barcode) {
      return await new Promise((resolve, reject) => {
        Taro.showModal(
          {
            title: "是否拆包销售",
            content: "当前扫码产品为非销售单元规格，是否拆包进行销售?(拆包后数据不可逆)",
            confirmText: "不拆包",
            cancelText: "确认拆包",
            cancelColor: "#ff0000bf",
            confirmColor: "#78ff09",
            success: async (res) => {
              if (res.cancel) {
                Taro.showLoading({title: "拆包中..."});
                try {
                  await request.post(`/crm-octm/v1/salesSplitRecord/executeSplit?frontId=${this.frontId}&barcode=${barcode}`, {
                    frontId: this.frontId,
                    barcode
                  })
                  resolve()
                } catch (e) {
                  setTimeout(() => {
                    Taro.hideLoading();
                  }, 2000)
                } finally {
                  Taro.hideLoading();
                }
              }
            }
          })
      })
    },

    /**
     * 扫码 - 间隔
     * @param {*} time
     */
    repetitionScanCodeTime(time) {
      setTimeout(() => {
        this.isTf = false;
      }, time);
    },

    /**
     * 本品-构建渲染数据结构
     *  { 酒A: {code: []} }
     */
    buildRenderDataSet(data) {
      const listData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding

      data.forEach((i) => {
        if (!listData[i.productCode + i.productBatch]) {

          listData[i.productCode + i.productBatch] = {
            ...i,
            actualPrice: i.actualPrice || '',
            discountRatio: i.discountRatio || 0,
            code: [],
          };
        }
        listData[i.productCode + i.productBatch].code.push(i);

        if (listData[i.productCode + i.productBatch].isMatch) {
          if (listData[i.productCode + i.productBatch].isMatch && this.quantityModal && listData[i.productCode + i.productBatch].barcode + i.productBatch == scanCodeEncoding + i.productBatch) {
            this.productQuantity = true
          }
        } else {
          let code = listData[i.productCode + i.productBatch].code.length
          let barcode = listData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
              if (item.barcode === barcode) {
                item.quantity = 1
              }
              return item
            })
          } else {
            listData[i.productCode + i.productBatch].barcodeDtos = {
              barcode,
              quantity: code
            }
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
              if (item.barcode === barcode) {
                item.barcodeDtos = {
                  ...item.barcodeDtos,
                  barcode,
                  quantity: 1
                }
                item.quantity = 1
              }
              return item
            })
          }
        }
      });
      this.listData = listData;
      for (let i in this.listData) {
        this.calculateTotalProductPrice(i)
      }

      // Taro.setStorageSync("listData", this.listData);
      // Taro.setStorageSync("historyScanData", this.historyScanData);
    },

    /**
     * 赠品-构建渲染数据结构
     *  { 酒A: {code: []} }
     */
    giftRenderDataSet(data) {
      const giftData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding

      data.forEach((i) => {
        // 1箱 2中盒码 3小盒码 4袋码
        const type = i.codeType.includes("箱")
          ? 1
          : i.codeType.includes("中盒")
            ? 2
            : i.codeType.includes("小盒")
              ? 3
              : 4;
        if (!giftData[i.productCode + i.productBatch]) {
          giftData[i.productCode + i.productBatch] = {
            ...i,
            actualPrice: i.actualPrice || "",
            code: [],
          };
          if (!giftData[i.codeTypeDesc]) {
            giftData[i.productCode + i.productBatch]["code" + type] = [];
          }
        }
        giftData[i.productCode + i.productBatch].code.push(i);

        let codes = giftData[i.productCode + i.productBatch].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if (!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        giftData[i.productCode + i.productBatch].code = ARR

        giftData[i.productCode + i.productBatch]["code" + type].push(i);
        if (giftData[i.productCode + i.productBatch].isMatch) {
          // this.batchNumberIndex = ''
          // this.batchNo = ''
        } else {
          let code = giftData[i.productCode + i.productBatch].code.length
          let barcode = giftData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
            giftData[i.productCode + i.productBatch].quantity = code
            this.giftScanData = this.giftScanData.map((item) => {
              if (item.barcode === barcode) {
                item.quantity = 1
              }
              return item
            })
          } else {
            giftData[i.productCode + i.productBatch].barcodeDtos = {
              barcode,
              quantity: code
            }
            giftData[i.productCode + i.productBatch].quantity = code
            this.giftScanData = this.giftScanData.map((item) => {
              if (item.barcode === barcode) {
                item.barcodeDtos = {
                  ...item.barcodeDtos,
                  barcode,
                  quantity: 1
                }
                item.quantity = 1
              }
              return item
            })
          }
        }
        this.giftData = giftData;
      });
    },

    /**
     * 解析二维码
     * 测试用码路径 HTTP://m.xj315.cn/M/M*VEA20230535010
     */
    analysisCode(url) {
      const index = url.lastIndexOf("/");
      return url.slice(index + 1, url.length);
    },

    /**
     * 提交前
     */
    async beforeSubmit() {
      if (!this.historyScanData.length) {
        Taro.showToast({
          title: "请添加卖品",
          icon: "none",
        });
        return;
      }
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        cancelText: "继续扫码",
        content: this.entryPage.promptMessage,
        success: async (res) => {
          if (res.confirm) {
            Taro.showLoading({title: "提交中..."});
            if (this.entryPage.type === "scanCodeOutboundStore") {
              this.verificationinput = "";//验证码
              // 校验实际价格是否为空
              let invalid = []
              this.historyScanData.forEach((item, index) => {
                if (!item.barcodeDtos.actualPrice || item.barcodeDtos.actualPrice === '') {
                  invalid.push(item)
                }
              })

              if (invalid.length) {
                Taro.showToast({
                  title: "请输入实际零售价格",
                  icon: "none",
                  duration: 3000,
                });
                return
              }

              let listData = this.listData
              let sum = 0
              for (const key in listData) {
                if (listData.hasOwnProperty(key)) {
                  listData[key].transactionAmount = Number(Decimal(listData[key].actualPrice).mul(listData[key].quantity).toString())
                  sum = Number(Decimal(sum).add(listData[key].transactionAmount).toString())
                }
              }

              this.dealMoney = await this.decimalPointCalculation(String(sum)) || ''

              this.modalVisible = true;
            }

            if (this.entryPage.type === "write-off") {
              await this.sendWriteOffRequest()
            }
            if (this.entryPage.type === "redemption-coupon") {
              await this.sendVoucherRedemption()
            }
            Taro.hideLoading();
          }
        },
      });
    },

    //  监听输入事件
    handleInput(field, val) {
      if (field === 'memberPhone') {

        // 判断值是否发生变化
        if (this.memberPhone === val) {
          return
        }

        this.memberName = ''
        this.verificationinput = ''
        // 隐藏会员名称
        this.memberNameDevelop = false
        this.isitAmember = false
        // this.disabled = true
      }
      this[field] = val;
    },

    // 小数点计算
    decimalPointCalculation(discount) {

      let discountname = discount.trim()

      // 1. 先过滤非法字符（保留数字和单个小数点）
      discountname = discountname.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.'); // 确保discountname只有数字和一个小数点

      // 2. 处理空值或纯小数点的情况（避免转为0）
      if (discountname === '.') {
        discountname = '1'; // 初始值设为1，允许输入1.XX
      }

      // 3. 实时限制小数点后最多两位（此时value已纯净）
      if (discountname.includes('.')) {
        const [integerPart, decimalPart] = discountname.split('.');
        // 整数部分为空时默认1（如输入.5 → 1.5）
        const integer = integerPart || '1';
        // 截断小数部分到两位
        const truncatedDecimal = decimalPart.slice(0, 2);
        discountname = `${integer}.${truncatedDecimal}`;
      }

      // 4. 处理整数部分为0的情况（禁止0）
      if (discountname.startsWith('0.')) { // 如输入0.1 → 转为1.01？根据需求调整
        discountname = discountname.replace('0.', '1.'); // 强制整数部分为1
      } else if (discountname === '0') {
        discountname = '1';
      }
      return discountname
    },

    // 实际价格
    async handleNumInput(e, index, key, productCode) {
      const quantity = e.detail.value;
      let itemData = this.listData[key];
      let historyScanData = this.historyScanData

      let value = Number((await this.decimalPointCalculation(quantity) || 0))

      // 建议零售价*0.8≤输入价格≤建议零售价*2
      let retailPrice = Number((historyScanData[index].retailPrice * 0.1 || 0).toFixed(2))

      if (value < retailPrice) {
        Taro.showToast({
          title: `价格不得低于${retailPrice}`,
          icon: "none",
          duration: 3000,
        });
        value = retailPrice
      }

      const n1 = Number(Decimal(value).div(historyScanData[index].retailPrice || 0).toString()).toFixed(2)
      let DiscountNumber = Number(Decimal(n1).mul(100).toString())

      let code = this.numberToChinese(DiscountNumber)

      this.listData[key] = {
        ...itemData,
        actualPrice: value,
        discountRatio: code || 0,
        barcodeDtos: {
          ...itemData.barcodeDtos,
          actualPrice: value
        }
      }

     historyScanData.forEach((item) => {
        const key1 = item.productCode + item.productBatch
        if (key1 === key) {
          item.actualPrice = value
          item.discountRatio = code || 0
          item.barcodeDtos = {
            ...item.barcodeDtos,
            actualPrice: value,
            discountRatio: code || 0,
          }
        }
      })

      console.log(this.listData, historyScanData, 'handleNumInput');
      this.calculateTotalProductPrice(key)
    },

    // 折扣计算
    actualPriceInput(prames) {

      const {index, event, key} = prames;
      let value = event.detail.value || ""
      let listData = this.listData

      listData[key].actualPrice = value
      listData[key].barcodeDtos = {
        ...listData[key].barcodeDtos,
        actualPrice: value
      }


      this.quantityModal = false

    },

    /**
     * 显示输入框
     * @param key
     * @param index
     */
    openInput(key, index) {
      this.listData[key].discountRatioNumber = this.chineseToNumber(this.listData[key].discountRatio)
      this.showInputComponent = true
      this.$nextTick(() => {
        this.$refs.discountRatioInput[index].focus()
      })
    },

    /**
     * 通过折扣计算零售价
     * @param e 折扣
     * @param key 当前编辑商品的key
     */
    calculatePriceByDiscount(e, key) {
      let n = Number(e.detail.value)
      if (!n) {
        Taro.showToast({title: `请输入折扣`, icon: "none", duration: 3000})
        return false;
      }
      n = n < 10 ? 10 : n > 100 ? 100 : n
      const currentData = this.listData[key]
      const numberStr = this.numberToChinese(n)

      console.log(key, currentData, 'calculatePriceByDiscount');
      const actualPrice = parseFloat(Decimal(n / 100).mul(currentData.retailPrice).toString()).toFixed(2)
      if (!currentData.isMatch) { // 二维码
        this.historyScanData.forEach((item) => {
          if (item.productCode === currentData.productCode && item.productBatch === currentData.productBatch) {
            item.barcodeDtos.discountRatio = currentData.discountRatio = numberStr

            item.barcodeDtos.actualPrice = currentData.actualPrice = actualPrice
            // ((n / 100) * currentData.retailPrice).toFixed(2)
          }
        })
      } else { // 条码
        let currentIndex = this.historyScanData.findIndex(item => item.productCode === currentData.productCode && item.productBatch === currentData.productBatch)
        this.historyScanData[currentIndex].barcodeDtos.discountRatio = currentData.discountRatio = numberStr
        this.historyScanData[currentIndex].barcodeDtos.actualPrice = currentData.actualPrice = actualPrice
        // ((n / 100) * currentData.retailPrice).toFixed(2)
      }

      this.showInputComponent = false
      this.calculateTotalProductPrice(key)
    },

    /**
     * 计算总金额
     * @param key
     */
    calculateTotalProductPrice(key) {
      this.listData[key].totalPrice = parseFloat(Decimal(this.listData[key].quantity).mul(this.listData[key].actualPrice).toString());
    },

    /**
     * 输入折扣
     */
    inputDiscountRatio(index, event, value) {
      console.log(index, event, value);
      // e.detail.value
    },

    /**
     * 折扣数字转中文
     * @param num
     * @returns {string}
     */
    numberToChinese(num) {

      // 处理非数字、负数或NaN的情况
      if (isNaN(num) || num < 0 || num >= 100) return '无折扣';

      const numStr = num.toString();
      const discountNums = {
        '0': '零', '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
      };

      let s = ''
      for (let i in numStr) {
        s = s + discountNums[numStr[i]];
      }

      return `${s}折`;
    },

    /**
     * 中文转数字
     */
    chineseToNumber(str) {
      if (str === '无折扣') {
        return '100';
      }
      const discountNums = {
        '零': '0', '一': '1', '二': '2', '三': '3', '四': '4', '五': '5', '六': '6', '七': '7', '八': '8', '九': '9'
      };
      let numStr = ''
      str = str.slice(0, -1)
      for (let i in str) {
        numStr = numStr + discountNums[str[i]];
      }
      return Number(numStr);
    },

    scanCodeOutbound() {
      const a = this.dealMoney;
      const b = this.memberPhone;
      const c = this.verificationinput;
      const d = this.memberName;

      let historyScanData = [...this.giftScanData, ...this.historyScanData].map((item) => {
        return {
          barcodeDtos: item.barcodeDtos,
          barcode: item.barcode,
        }
      })
      const isGiftFlag = historyScanData.find(item => item.barcodeDtos.giftFlag === 1)
      console.log(isGiftFlag, historyScanData, 'isGiftFlag');

      const reg = /^(([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/;
      const regPhone = /^1[23456789]\d{9}$/;
      if (!b && isGiftFlag) {
        Taro.showToast({
          title: "请输入手机号",
          icon: "none",
          duration: 3000,
        });
      } else if (b && !regPhone.test(b) && isGiftFlag) {
        Taro.showToast({
          title: "请输入正确的手机号",
          icon: "none",
          duration: 3000,
        });
      } else if (!d && isGiftFlag) {
        Taro.showToast({
          title: "会员名称不能为空",
          icon: "none",
          duration: 3000,
        });
      } else if (!a) {
        Taro.showToast({
          title: "金额不能为空",
          icon: "none",
          duration: 3000,
        });
      } else if (!reg.test(a)) {
        Taro.showToast({
          title: "输入金额有误",
          icon: "none",
          duration: 3000,
        });
      } else if (this.giftScanData.length && isEmpty(c) && isGiftFlag) {
        Taro.showToast({
          title: "验证码不能为空",
          icon: "none",
          duration: 3000,
        });
      } else {
        this.sendScanCodeDeliveryStorage();
      }
    },

    /**
     * 提交出库参数
     * @param data
     * @returns {{enterType: string, participatorName, participatorCode, participatorType: string, sourceType: string, relateType: number, scanAction: string, barcodes: *, barcodeDtos: *, dealAmount: string, code: string, memberPhone: string, memberName: string}}
     */
    deliveryStorageParams(data) {
      const {terminal} = this.entryPage.data;
      return {
        ...this.$store.state.app.location,
        enterType: "2", // 1手动输入 2扫码输入
        participatorName: terminal.terminalName,
        participatorCode: terminal.terminalCode,
        participatorType: "terminal",
        sourceType: "c",
        relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_outbound",
        barcodes: data.map((i) => i.barcode),
        barcodeDtos: data.map((i) => i.barcodeDtos),
        dealAmount: this.dealMoney,
        code: this.verificationinput,
        memberPhone: this.memberPhone,
        memberName: this.memberName,
        frontId: this.frontId,
      }
    },

    /**
     * 发生核销出库请求
     * @returns {Promise<void>}
     */
    async sendWriteOffRequest() {
      console.log(this.entryPage.data);
      const {writeOffCode, terminal} = this.entryPage.data;
      let params = this.deliveryStorageParams(this.historyScanData)
      params = {
        ...params,
        storeCode: terminal.terminalCode,
        storeName: terminal.terminalName,
        writeOffCode: writeOffCode,
        orderWriteOffFlag: "Y",
      }
      const res = await request.post("/crm-octm/v1/scanner/scanCodeRecord/terminalCreatBatch", params);
      console.log(res);
      Taro.redirectTo({
        url: `/cps/points-redemption/write-off-completed/index?success=${res ? "success" : "error"}`,
      });

    },

    /**
     * 卡券核销 - 提交出库
     * @returns {Promise<void>}
     */
    async sendVoucherRedemption() {
      const { verifyCode } = this.entryPage.data;
      let historyScanData = this.historyScanData.map((item) => {
        return {
          barcodeDtos: item.barcodeDtos,
          barcode: item.barcode,
        }
      })
      let parameter = this.deliveryStorageParams(historyScanData)
      parameter.cardWriteOffFlag = 'Y'
      parameter.verifyCode = verifyCode
      await request.post(
        "/crm-octm/v1/scanner/scanCodeRecord/terminalCreatBatch", parameter);
      wx.showToast({
        icon: "none",
        title: "出库成功",
      });
      setTimeout(() => {
        Taro.reLaunch({
          url: `/cps/voucher-redemption/coupon-list/index`,
        });
      }, 1000);
    },

    /**
     * 商品销售 - 提交
     */
    async sendScanCodeDeliveryStorage(l) {
      if(!this.allow) return;
      this.allow = false;

      try {
        // 赠品
        let giftScanData = this.giftScanData.map((item) => {
          return {
            barcodeDtos: item.barcodeDtos,
            barcode: item.barcode,
          }
        })

        // 本品
        let historyScanData = this.historyScanData.map((item) => {
          return {
            barcodeDtos: item.barcodeDtos,
            barcode: item.barcode,
          }
        })
        let dataVlaue = [...giftScanData, ...historyScanData]

        let parameter = this.deliveryStorageParams(dataVlaue)
        Taro.showLoading({title: "提交中..."});
        const res = await request.post(
          "/crm-octm/v1/scanner/scanCodeRecord/terminalCreatBatch", parameter);
        this.modalVisible = false;
        wx.showToast({
          icon: "none",
          title: "出库成功",
        });
        wx.setStorageSync("scanCodeInfo", res);
        setTimeout(() => {
          Taro.redirectTo({
            url: '/views/scan-code-outbound/components/delivery-successful/index',
          });
        }, 1000);
      } finally {
        this.allow = true;
      }

    },
  },
};
</script>

<style scoped></style>
